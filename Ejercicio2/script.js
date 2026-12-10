// 1. Capturamos los elementos del DOM
const formulario = document.getElementById('formularioPedido');
const cajaResultado = document.getElementById('resultado');

// 2. Escuchamos el evento submit
formulario.addEventListener('submit', procesarPedido);

// Función auxiliar para mostrar mensajes
function mostrarMensaje(html, esError = false) {
  cajaResultado.innerHTML = html;
  cajaResultado.classList.remove('oculto');
  cajaResultado.classList.toggle('error', esError);
}

// 3. Función principal del examen
function procesarPedido(evento) {
  evento.preventDefault(); // Evita que la página se recargue

  try {
    // --- A. OBTENER Y CONVERTIR DATOS ---
    // Usamos .trim() para quitar espacios en blanco
    const cliente = document.getElementById('cliente').value.trim();
    const producto = document.getElementById('producto').value.trim();
    // Usamos Number() para asegurar que son números
    const cantidad = Number(document.getElementById('cantidad').value);
    const precioUnitario = Number(document.getElementById('precio').value);

    // --- B. VALIDACIONES BÁSICAS ---
    if (cliente === "" || producto === "") {
      throw new Error('El nombre del cliente y el producto no pueden estar vacíos.');
    }
    if (isNaN(cantidad) || isNaN(precioUnitario)) {
      throw new Error('La cantidad y el precio deben ser valores numéricos.');
    }
    if (cantidad <= 0 || precioUnitario <= 0) {
      throw new Error('La cantidad y el precio deben ser mayores a cero.');
    }

    // --- C. CÁLCULOS ---
    const subtotal = cantidad * precioUnitario;
    const igv = subtotal * 0.18; // 18% del subtotal
    let total = subtotal + igv;   // Sumamos el IGV

    let descuento = 0; // Usamos let porque puede cambiar
    
    // Regla: Descuento del 10% si el total supera 200 soles
    if (total > 200) {
      descuento = total * 0.10;
      total = total - descuento; // Restamos el descuento
    }

    // --- D. CREAR EL OBJETO ---
    const pedido = {
      cliente: cliente,
      producto: producto,
      cantidad: cantidad,
      precioUnitario: precioUnitario,
      subtotal: subtotal,
      igv: igv,
      descuento: descuento,
      total: total
    };

    // --- E. MOSTRAR EN CONSOLA (JSON) ---
    console.log('Objeto Pedido:', pedido);
    console.log('JSON Pedido:', JSON.stringify(pedido, null, 2));

    // --- F. MOSTRAR EN PANTALLA ---
    mostrarMensaje(`
      <h2>✅ Pedido Registrado</h2>
      <p><strong>Cliente:</strong> ${pedido.cliente}</p>
      <p><strong>Producto:</strong> ${pedido.producto}</p>
      <p><strong>Subtotal:</strong> S/ ${pedido.subtotal.toFixed(2)}</p>
      <p><strong>IGV (18%):</strong> S/ ${pedido.igv.toFixed(2)}</p>
      <p><strong>Descuento:</strong> - S/ ${pedido.descuento.toFixed(2)}</p>
      <p style="font-size: 1.1rem; margin-top: 10px;"><strong>Total a pagar:</strong> S/ ${pedido.total.toFixed(2)}</p>
    `);

  } catch (error) {
    // Si algo falla en las validaciones, cae aquí
    console.error(error.message);
    mostrarMensaje(`
      <h2>⚠️ Error</h2>
      <p>${error.message}</p>
    `, true);
  }
}