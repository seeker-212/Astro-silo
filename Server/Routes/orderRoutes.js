import express from "express";
import adminAuth from "../Middlewares/adminAuth.js";
import authUser from "../Middlewares/auth.js";

import {
  placeOrder,
  placeOrderPaystack,
  allOrders,
  userOrders,
  updateStatus,
  verifyPaystackWebhook,
  verifyPayment,
} from "../Controllers/orderController.js";

const orderRouter = express.Router();

//Admin Features
orderRouter.post("/list", adminAuth, allOrders);
orderRouter.post("/status", adminAuth, updateStatus);

// payment Features
orderRouter.post("/place", authUser, placeOrder);
orderRouter.post("/paystack", authUser, placeOrderPaystack);

// Verify payment (frontend calls this after redirect)
orderRouter.get("/verify/:reference", verifyPayment);

// Webhook (no auth middleware here — Paystack calls this directly)
orderRouter.post(
  "/paystack/webhook",
  express.json({ type: "application/json" }),
  verifyPaystackWebhook
);

//User Feature
orderRouter.post("/userorders", authUser, userOrders);

export default orderRouter;
