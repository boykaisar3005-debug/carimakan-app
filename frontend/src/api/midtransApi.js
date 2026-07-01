// Simple payment processing without external gateway
// Just for demonstration purposes

/**
 * Process payment with a simple confirmation
 */
export async function processSimplePayment(orderData) {
  try {
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    return {
      success: true,
      status: "completed",
      transactionId: `TRX-${Date.now()}`,
      message: "Pembayaran berhasil diproses",
    };
  } catch (error) {
    console.error("Payment error:", error);
    return {
      success: false,
      status: "failed",
      message: error.message || "Pembayaran gagal",
    };
  }
}

/**
 * Verify payment status
 */
export async function verifySimplePayment(transactionId) {
  try {
    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      success: true,
      status: "completed",
      transactionId: transactionId,
    };
  } catch (error) {
    console.error("Verification error:", error);
    return {
      success: false,
      message: error.message || "Verifikasi gagal",
    };
  }
}
