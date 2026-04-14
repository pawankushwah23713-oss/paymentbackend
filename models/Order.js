import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  orderId: String,
  productName: String,
  amount: Number,
  status: {
    type: String,
    default: "CREATED"
  }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);