const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// DATABASE CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/alsafa")
.then(() => console.log("✅ Database Connected"))
.catch(err => console.log(err));

// MODEL
const Order = mongoose.model("Order", {
  name: String,
  phone: String,
  address: String,
  items: String,
  date: String
});

// API - SAVE ORDER
app.post("/order", async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.send("Order Saved");
});

// API - GET ORDERS
app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// SERVER START
app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});
