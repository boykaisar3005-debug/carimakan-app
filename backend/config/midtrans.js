import midtransClient from "midtrans-client";

// Initialize Midtrans Snap client
const snap = new midtransClient.Snap({
  isProduction: false, // Set to true for production
  serverKey: process.env.MIDTRANS_SERVER_KEY || "SB-Mid-server-XXXXXXXXXXXXXXXXXX",
  clientKey: process.env.MIDTRANS_CLIENT_KEY || "SB-Mid-client-XXXXXXXXXXXXXXXXXX",
});

// Initialize Midtrans Core API client
const core = new midtransClient.CoreApi({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY || "SB-Mid-server-XXXXXXXXXXXXXXXXXX",
  clientKey: process.env.MIDTRANS_CLIENT_KEY || "SB-Mid-client-XXXXXXXXXXXXXXXXXX",
});

export { snap, core };
