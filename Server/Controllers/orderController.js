import orderModel from "../Models/orderModel.js";
import userModel from "../Models/userModel.js";
import axios from "axios";
import crypto from "crypto";

// Placing orders using cash on delivery method
const placeOrder = async (req, res) => {
  try {
    const { items, amount, address } = req.body; // no userId from frontend

    const orderData = {
      userId: req.userId, // This will come from already provided token
      items,
      amount,
      address,
      paymentMethod: "Cash On Delivery",
      payment: true,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    // Clear the cart after placing order
    await userModel.findByIdAndUpdate(req.userId, { cartData: {} });

    res.json({ success: true, message: "Order Placed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ---------- Paystack: Initialize Payment -----------
// Create Paystack transaction (won't save to db unless payment is verified)
const placeOrderPaystack = async (req, res) => {
  try {
    const { items, amount, address, email } = req.body;

    // Initialize Paystack payment
    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email, // This email is required by Paystack
        amount: amount * 100, // get the amount in kobo
        metadata: {
          userId: req.userId, //  store userId
          items, //  store cart items
          address, // store delivery address
        },
        callback_url: "http://localhost:5173/payment-callback", // redirect after payment
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({ success: true, url: response.data.data.authorization_url });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ success: false, message: "Payment init failed" });
  }
};

// This verify the payment first
// Manual verification (((if you want to double-check reference from frontend)))
const verifyPayment = async (req, res) => {
  try {
    const { reference } = req.params;
    console.log("Verifying reference:", reference);

    // Call Paystack API
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    // This Variable Store The Data frpm paystack
    const paystackData = response.data.data;

    if (response.data.status && paystackData.status === "success") {
      return res.json({ success: true, data: paystackData });
    } else {
      return res.json({ success: false, data: paystackData });
    }
  } catch (error) {
    console.error("Paystack verification failed:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};

// This controller Verifies paystack webhook(And it will be saved to db because payment is verified)
const verifyPaystackWebhook = async (req, res) => {
  try {
    const secret = process.env.PAYSTACK_SECRET_KEY;
    //This will Hash the password, using cryptography
    const hash = crypto
      .createHmac("sha512", secret)
      .update(JSON.stringify(req.body))
      .digest("hex");

    if (hash !== req.headers["x-paystack-signature"]) {
      return res.status(400).send("Invalid signature");
    }

    const event = req.body;

    if (event.event === "charge.success") {
      const { userId, items, address } = event.data.metadata;
      const amount = event.data.amount / 100;

      // And once the payment is successful the order will be verified
      const newOrder = new orderModel({
        userId,
        items,
        amount,
        address,
        status: "Order Placed",
        paymentMethod: "Paystack",
        payment: true,
        date: Date.now(),
      });

      await newOrder.save();
      console.log("Order created:", newOrder._id);

      // Then once the payment is True the cart will be cleared
      await userModel.findByIdAndUpdate(userId, { cartData: {} });
      console.log("Cart cleared for user:", userId);
    }
    res.sendStatus(200);
  } catch (error) {
    console.error("Webhook error:", error.message);
    res.sendStatus(500);
  }
};

// This will access all order data from Admin Panel
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// This will access all orders from users that are logged-in
const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.userId }); // secure
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Admin update order status
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    await orderModel.findByIdAndUpdate(orderId, { status });

    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  placeOrder,
  placeOrderPaystack,
  verifyPaystackWebhook,
  allOrders,
  userOrders,
  updateStatus,
  verifyPayment,
};
