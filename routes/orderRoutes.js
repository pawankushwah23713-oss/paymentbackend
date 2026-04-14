import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

// Create Order
router.post("/create-order", async (req, res) => {
  try {
    const { name, amount } = req.body;

    const order = new Order({
      orderId: "ORD_" + Date.now(),
      productName: name,
      amount
    });

    await order.save();

    res.json({
      success: true,
      order
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all orders
router.get("/orders", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

// Payment success
router.post("/payment-success", async (req, res) => {
  const { orderId } = req.body;

  await Order.findOneAndUpdate(
    { orderId },
    { status: "SUCCESS" }
  );

  res.json({ success: true });
});

export default router;