let listaPedidos = [];

const formulario = document.getElementById("formularioPedido");
const tabla = document.getElementById("tablaPedidos");
const txtSubtotal = document.getElementById("subtotal");
const txtIva = document.getElementById("iva");
const txtTotal = document.getElementById("totalAcumulado");
const btnLimpiar = document.getElementById("btnLimpiar");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    let producto = document.getElementById("producto").value.trim();
    let precio = Number(document.getElementById("precio").value);
    let cantidad = Number(document.getElementById("cantidad").value);

    if (producto === "" || precio <= 0 || cantidad <= 0) {
        alert("Completa los campos correctamente.");
        return;
    }

    let subtotal = precio * cantidad;


    listaPedidos.push({ producto, precio, cantidad, subtotal });

    actualizarTabla();
    formulario.reset();
    document.getElementById("producto").focus();
});

function actualizarTabla() {
    tabla.innerHTML = "";
    let acumuladorSubtotal = 0;

    if (listaPedidos.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="5" class="mensaje-vacio">No hay pedidos registrados</td>
            </tr>
        `;
        txtSubtotal.textContent = "0.00";
        txtIva.textContent = "0.00";
        txtTotal.textContent = "0.00";
        return;
    }

    
    for (let i = 0; i < listaPedidos.length; i++) {
        let p = listaPedidos[i];
        acumuladorSubtotal += p.subtotal;

        tabla.innerHTML += `
            <tr>
                <td>${p.producto}</td>
                <td>$${p.precio.toFixed(2)}</td>
                <td>${p.cantidad}</td>
                <td>$${p.subtotal.toFixed(2)}</td>
                <td>
                    <button class="btn-eliminar" onclick="eliminarPedido(${i})">Eliminar</button>
                </td>
            </tr>
        `;
    }

    let iva = acumuladorSubtotal * 0.16;
    let totalGeneral = acumuladorSubtotal + iva;

    txtSubtotal.textContent = acumuladorSubtotal.toFixed(2);
    txtIva.textContent = iva.toFixed(2);
    txtTotal.textContent = totalGeneral.toFixed(2);
}

function eliminarPedido(indice) {
    listaPedidos.splice(indice, 1);
    actualizarTabla();
}

btnLimpiar.addEventListener("click", function() {
    if (listaPedidos.length === 0) {
        alert("No hay pedidos para limpiar.");
        return;
    }

    if (confirm("¿Deseas eliminar todos los pedidos?")) {
        listaPedidos = [];
        actualizarTabla();
    }
});