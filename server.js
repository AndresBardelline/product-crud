const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// Conexión a base SQLite
const db = new sqlite3.Database("database.sqlite", (err) => {
    if (err) console.error("❌ Error al conectar:", err.message);
    else console.log("✅ Conectado a SQLite");
});

// Crear tabla si no existe
db.run(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        buy_price REAL NOT NULL,
        sale_price REAL NOT NULL
    )
`);

// ---------------------------
//        RUTAS CRUD
// ---------------------------

// Obtener todos
app.get("/products", (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Obtener uno
app.get("/products/:id", (req, res) => {
    db.get("SELECT * FROM products WHERE id = ?", [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(row);
    });
});

// Crear
app.post("/products", (req, res) => {
    const { name, description, buy_price, sale_price } = req.body;

    if (!name || !description || !buy_price || !sale_price)
        return res.status(400).json({ error: "Todos los campos son obligatorios" });

    if (sale_price <= buy_price)
        return res.status(400).json({ error: "El precio de venta debe ser mayor al de compra" });

    db.run(
        "INSERT INTO products (name, description, buy_price, sale_price) VALUES (?, ?, ?, ?)",
        [name, description, buy_price, sale_price],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        }
    );
});

// Editar
app.put("/products/:id", (req, res) => {
    const { name, description, buy_price, sale_price } = req.body;

    if (sale_price <= buy_price)
        return res.status(400).json({ error: "El precio de venta debe ser mayor al de compra" });

    db.run(
        "UPDATE products SET name=?, description=?, buy_price=?, sale_price=? WHERE id=?",
        [name, description, buy_price, sale_price, req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ updated: this.changes });
        }
    );
});

// Eliminar
app.delete("/products/:id", (req, res) => {
    db.run("DELETE FROM products WHERE id=?", [req.params.id], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ deleted: this.changes });
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});
