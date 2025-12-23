const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());

const cars = [
  { id: 1, name: "BMW M4", price: "₹1.45 Crore" },
  { id: 2, name: "Audi R8", price: "₹2.30 Crore" },
  { id: 3, name: "Mercedes AMG GT", price: "₹2.70 Crore" }
];

app.get("/api/cars", (req, res) => {
  res.json(cars);
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on port 5000");
});
