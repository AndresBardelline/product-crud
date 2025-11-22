const API_URL = "http://localhost:3000/products";

// Cargar los productos al iniciar
document.addEventListener("DOMContentLoaded", loadProducts);

// ---------------------------
// CARGAR PRODUCTOS
// ---------------------------
function loadProducts() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("product-table");
            table.innerHTML = "";

            data.forEach(p => {
                table.innerHTML += `
                    <tr>
                        <td>${p.id}</td>
                        <td>${p.name}</td>
                        <td>${p.description}</td>
                        <td>${p.buy_price}</td>
                        <td>${p.sale_price}</td>
                        <td>
                            <button class="btn btn-warning btn-sm" onclick="editProduct(${p.id})">Editar</button>
                            <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})">Eliminar</button>
                        </td>
                    </tr>
                `;
            });
        });
}

// ---------------------------
// GUARDAR (CREAR O EDITAR)
// ---------------------------
function saveProduct() {
    const id = document.getElementById("product-id").value;
    const name = document.getElementById("product-name").value;
    const description = document.getElementById("product-description").value;
    const buy = Number(document.getElementById("product-buy").value);
    const sale = Number(document.getElementById("product-sale").value);

    // Validaciones
    if (!name || !description || !buy || !sale) {
        alert("Todos los campos son obligatorios");
        return;
    }

    if (sale <= buy) {
        alert("El precio de venta debe ser mayor al precio de compra");
        return;
    }

    const data = { name, description, buy_price: buy, sale_price: sale };

    const options = {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    };

    const url = id ? `${API_URL}/${id}` : API_URL;

    fetch(url, options)
        .then(res => res.json())
        .then(() => {
            loadProducts();
            limpiarFormulario();
            cerrarModal();
        });
}

// ---------------------------
// EDITAR
// ---------------------------
function editProduct(id) {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(p => {
            document.getElementById("product-id").value = p.id;
            document.getElementById("product-name").value = p.name;
            document.getElementById("product-description").value = p.description;
            document.getElementById("product-buy").value = p.buy_price;
            document.getElementById("product-sale").value = p.sale_price;

            // Abrir modal
            new bootstrap.Modal(document.getElementById("modalProducto")).show();
        });
}

// ---------------------------
// ELIMINAR
// ---------------------------
function deleteProduct(id) {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;

    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => loadProducts());
}

// ---------------------------
// UTILIDADES
// ---------------------------
function limpiarFormulario() {
    document.getElementById("product-id").value = "";
    document.getElementById("product-name").value = "";
    document.getElementById("product-description").value = "";
    document.getElementById("product-buy").value = "";
    document.getElementById("product-sale").value = "";
}

function cerrarModal() {
    const modalElement = document.getElementById("modalProducto");
    const modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();
}
