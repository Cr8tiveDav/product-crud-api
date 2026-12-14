import express from 'express';
import { randomUUID } from 'node:crypto';

const app = express();
app.use(express.json());
app.use((err, _req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  next(err);
});

const PORT = 3000;

// In-memory storage for products
const products = [];
// =========================================
// ======= CREATE a new product =======
// =========================================
app.post('/api/products', (req, res) => {
  const { name, price } = req.body ?? {};

  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  const product = { id: randomUUID(), name, price, currency: 'NGN' };
  products.push(product);

  res.status(201).json({ message: 'Product created successfully', product });
});

// =========================================
// ======= GET all products =======
// =========================================
app.get('/api/products', (req, res) => {
  res.json({ products, count: products.length });
});

// =========================================
// ======= GET a SINGLE product by ID =======
// =========================================
app.get('/api/products/:id', (req, res) => {
  const productId = req.params.id;

  const product = products.find((product) => product.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
});

// =========================================
// ======= Update a product by ID =======
// =========================================
app.put('/api/products/:id', (req, res) => {
  const productId = req.params.id;
  const { name, price } = req.body ?? {};

  const product = products.find((product) => product.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const updatedProduct = {
    ...product,
    name: name || product.name,
    price: price || product.price,
  };

  const productIndex = products.findIndex(
    (product) => product.id === productId
  );
  products[productIndex] = updatedProduct;

  res.json({
    message: 'Product updated successfully',
    product: updatedProduct,
  });
});

// =========================================
// ======= Delete a product by ID =======
// =========================================
app.delete('/api/products/:id', (req, res) => {
  const productId = req.params.id;

  const productIndex = products.findIndex(
    (product) => product.id === productId
  );
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  products.splice(productIndex, 1);

  res.json({ message: 'Product deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
