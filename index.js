import express from "express";

const app = express();
app.use(express.json());

const PORT = 3000;

let products = [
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



app.post("/products", (req, res) => {
  const { productname, productprice } = req.body;

  if (!productname || !productprice) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  const newProduct = {
    id: Date.now(),
    productname,
    productprice: Number(productprice),
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});


app.patch("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not Found!" });
  }

  const { productname, productprice } = req.body;

  if (productname !== undefined) {
    product.productname = productname;
  }

  if (productprice !== undefined) {
    product.productprice = Number(productprice);
  }

  res.status(200).json(product);
});

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  products = products.filter((item) => item.id !== id);

  res.status(200).json(products);
});


app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
