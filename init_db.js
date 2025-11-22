const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("database.sqlite");

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT NOT NULL,
            buy_price REAL NOT NULL,
            sale_price REAL NOT NULL
        )
    `);
});

db.close();
console.log("Tabla 'products' creada o ya existente.");
