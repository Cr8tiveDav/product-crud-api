# Product CRUD API

A simple RESTful API built with **Node.js** and **Express 5** for managing products using in-memory storage.

## Features

- Create, read, update, and delete products (CRUD)
- Auto-generated UUIDs using Node's built-in `node:crypto` (`randomUUID`)
- Default `NGN` currency on created products
- Request validation and malformed JSON error handling

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   node app.js
   ```
   Or with auto-reload (requires `nodemon` installed globally or locally):
   ```bash
   npm run dev
   ```

The server runs on `http://localhost:3000`.

## API Endpoints

Base URL: `http://localhost:3000/api/products`

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/products` | Create a new product | `{ "name": "Laptop", "price": 500000 }` |
| `GET` | `/api/products` | Get all products & total count | — |
| `GET` | `/api/products/:id` | Get a single product by ID | — |
| `PUT` | `/api/products/:id` | Update a product by ID | `{ "name": "Pro Laptop", "price": 650000 }` |
| `DELETE` | `/api/products/:id` | Delete a product by ID | — |

## Example Request

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Wireless Mouse", "price": 15000}'
```

**Response (`201 Created`):**

```json
{
  "message": "Product created successfully",
  "product": {
    "id": "b7c2f3b4-1234-4a5b-9c8d-0123456789ab",
    "name": "Wireless Mouse",
    "price": 15000,
    "currency": "NGN"
  }
}
```

> **Note:** Products are stored in memory and will reset whenever the server restarts.
