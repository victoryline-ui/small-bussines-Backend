import express from "express";

const app = express();
const PORT = 3000;

const products = [
  { id: 1, productname: "burger", productprice: 25 },
  { id: 2, productname: "fries", productprice: 20 },
  { id: 3, productname: "footlong", productprice: 32 },
];

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.get("/products", (req, res) => {
  res.status(200).json(products);
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
});

app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
