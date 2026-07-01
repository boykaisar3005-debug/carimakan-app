import { Router } from "express";
import { snap } from "../config/midtrans.js";

const router = Router();

// "Database" pesanan sementara, disimpan di memori server.
// Catatan: data ini akan hilang setiap kali server di-restart
const orders = [];
let nextOrderId = 1001;

// POST /api/orders -> membuat pesanan baru (checkout)
// Body: { items: [{ id, name, price, quantity }], customerName, tableNumber, customerEmail, paymentMethod }
router.post("/", async (req, res) => {
  const { items, customerName = "Pelanggan", tableNumber = "-", customerEmail = "customer@example.com", paymentMethod = "qris" } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Keranjang masih kosong, tidak bisa membuat pesanan.",
    });
  }

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const orderId = nextOrderId++;

  try {
    // Buat transaction di Midtrans
    const transactionDetails = {
      order_id: `ORDER-${orderId}-${Date.now()}`,
      gross_amount: total,
    };

    const customerDetails = {
      first_name: customerName,
      email: customerEmail,
      phone: "-",
    };

    const itemDetails = items.map(item => ({
      id: item.id,
      price: item.price,
      quantity: item.quantity,
      name: item.name,
    }));

    // Tentukan enabled payment methods berdasarkan metode yang dipilih
    let enabledPayments = ["credit_card", "bank_transfer", "echannel"];
    if (paymentMethod === "qris") {
      enabledPayments = ["qris"];
    } else if (paymentMethod === "ewallet") {
      enabledPayments = ["gopay", "ovo", "dana", "linkaja"];
    }

    const payload = {
      transaction_details: transactionDetails,
      customer_details: customerDetails,
      item_details: itemDetails,
      enabled_payments: enabledPayments,
      callbacks: {
        finish: `${process.env.BASE_URL || "http://localhost:5173"}/payment-success`,
        error: `${process.env.BASE_URL || "http://localhost:5173"}/payment-error`,
        pending: `${process.env.BASE_URL || "http://localhost:5173"}/payment-pending`,
      },
    };

    // Create Snap transaction token
    const snapResponse = await snap.createTransaction(payload);

    // Simpan order ke memori dengan status pending
    const newOrder = {
      id: orderId,
      orderId: transactionDetails.order_id,
      customerName,
      tableNumber,
      customerEmail,
      items,
      total,
      paymentMethod,
      status: "pending",
      snapToken: snapResponse.token,
      redirectUrl: snapResponse.redirect_url,
      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);

    res.status(201).json({
      success: true,
      message: "Pesanan berhasil dibuat! Silakan lanjutkan ke pembayaran.",
      data: {
        id: newOrder.id,
        orderId: newOrder.orderId,
        snapToken: newOrder.snapToken,
        redirectUrl: newOrder.redirectUrl,
        total: newOrder.total,
        paymentMethod: newOrder.paymentMethod,
      },
    });
  } catch (error) {
    console.error("Error creating Midtrans transaction:", error);
    res.status(500).json({
      success: false,
      message: "Gagal membuat transaksi pembayaran. Silakan coba lagi.",
      error: error.message,
    });
  }
});

// GET /api/orders -> lihat semua pesanan
router.get("/", (req, res) => {
  res.json({ success: true, count: orders.length, data: orders });
});

// GET /api/orders/:id -> cek status satu pesanan
router.get("/:id", (req, res) => {
  const order = orders.find((o) => o.id === Number(req.params.id));
  if (!order) {
    return res.status(404).json({ success: false, message: "Pesanan tidak ditemukan" });
  }
  res.json({ success: true, data: order });
});

// POST /api/orders/verify/:orderId -> verify payment status
router.post("/verify/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = orders.find((o) => o.orderId === orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Pesanan tidak ditemukan",
      });
    }

    // Get transaction status from Midtrans
    const transaction = await snap.transaction.status(orderId);

    // Update order status
    if (transaction.transaction_status === "settlement") {
      order.status = "paid";
    } else if (transaction.transaction_status === "pending") {
      order.status = "pending";
    } else if (
      transaction.transaction_status === "deny" ||
      transaction.transaction_status === "cancel" ||
      transaction.transaction_status === "expire"
    ) {
      order.status = "failed";
    }

    res.json({
      success: true,
      data: {
        id: order.id,
        status: order.status,
        transactionStatus: transaction.transaction_status,
        paymentMethod: order.paymentMethod,
      },
    });
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.status(500).json({
      success: false,
      message: "Gagal memverifikasi pembayaran",
      error: error.message,
    });
  }
});

export default router;
