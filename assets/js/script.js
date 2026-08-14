// Manejar selección del menú principal de productos
document.querySelectorAll(".menu-option").forEach((option) => {
  option.addEventListener("click", function () {
    limpiarFormulario();
    // Remover selección de otros elementos
    document
      .querySelectorAll(".menu-option")
      .forEach((opt) => opt.classList.remove("selected"));
    this.classList.add("selected");

    // Ocultar todos los contenidos
    document
      .querySelectorAll(".form-content")
      .forEach((content) => content.classList.remove("active"));

    // Mostrar el contenido correspondiente
    const product = this.dataset.product;
    const contentId = product + "-content";
    const content = document.getElementById(contentId);
    if (content) {
      content.classList.add("active");
    }
  });
});

let selectedSize = null;
let selectedSizePrice = 0;
// Tu número de WhatsApp
const WHATSAPP_NUMBER = "50687064198";
// Contadores de flores
let floresNaturales = 0;
let floresArtificiales = 0;
let floresAzucar = 0;
// Manejar selección de tamaño
document.querySelectorAll(".size-option").forEach((option) => {
  option.addEventListener("click", function () {
    document
      .querySelectorAll(".size-option")
      .forEach((opt) => opt.classList.remove("selected"));
    this.classList.add("selected");
    selectedSize = this.dataset.size;
    selectedSizePrice = parseInt(this.dataset.price);
    calculateTotal();
  });
});
// Limipiar formulario al cambiar de producto
function limpiarFormulario() {
  // Limpiar formularios
  document.querySelectorAll("form").forEach((form) => form.reset());

  // Quitar selecciones visuales
  document.querySelectorAll(".size-option").forEach((option) => {
    option.classList.remove("selected");
  });

  // Reiniciar variables de Pasteles
  selectedSize = null;
  selectedSizePrice = 0;

  // Reiniciar variables de Tortas Frías
  selectedSizeTF = null;
  selectedSizePriceTF = 0;

  // Reiniciar flores
  floresNaturales = 0;
  floresArtificiales = 0;
  floresAzucar = 0;

  // Reiniciar contadores visuales
  const naturales = document.getElementById("flores-naturales-count");
  const artificiales = document.getElementById("flores-artificiales-count");
  const azucar = document.getElementById("flores-azucar-count");

  if (naturales) naturales.textContent = "0";
  if (artificiales) artificiales.textContent = "0";
  if (azucar) azucar.textContent = "0";

  // Reiniciar precios
  document.getElementById("total-price").textContent = "0";
  document.getElementById("tf-total-price").textContent = "0";
  document.getElementById("cupcakes-total-price").textContent = "0";

  // Limpiar desglose de precios
  document.getElementById("price-details").innerHTML = "";
  document.getElementById("tf-price-details").innerHTML = "";
  document.getElementById("cupcakes-price-details").innerHTML = "";

  // Limpiar resumen generado
  document.getElementById("summary-content").innerHTML = "";
  document.getElementById("tf-summary-content").innerHTML = "";
  document.getElementById("cupcakes-summary-content").innerHTML = "";

  // Ocultar resumen
  document.getElementById("summary").style.display = "none";
  document.getElementById("tf-summary").style.display = "none";
  document.getElementById("cupcakes-summary").style.display = "none";

  // Ocultar botones WhatsApp
  document.getElementById("whatsapp-btn").style.display = "none";
  document.getElementById("tf-whatsapp-btn").style.display = "none";
}
// Manejar contadores de flores
function changeFlower(type, change) {
  if (type === "naturales") {
    floresNaturales = Math.max(0, floresNaturales + change);
    document.getElementById("flores-naturales-count").textContent =
      floresNaturales;
  } else if (type === "artificiales") {
    floresArtificiales = Math.max(0, floresArtificiales + change);
    document.getElementById("flores-artificiales-count").textContent =
      floresArtificiales;
  } else if (type === "azucar") {
    floresAzucar = Math.max(0, floresAzucar + change);
    document.getElementById("flores-azucar-count").textContent = floresAzucar;
  }
  calculateTotal();
}
// Calcular total automáticamente
function calculateTotal() {
  let total = selectedSizePrice;
  let details = [];
  // Agregar precio base
  if (selectedSize) {
    const sizeNames = {
      "16cm": "16cm (8 porciones)",
      "18cm": "18cm (15 porciones)",
      "22cm": "22cm (24 porciones)",
      "26cm": "26cm (30 porciones)",
    };
    details.push({
      name: sizeNames[selectedSize],
      price: selectedSizePrice,
    });
  }
  // Sabor de masa
  const masa = document.getElementById("masa");
  if (masa.value) {
    const masaPrice = parseInt(masa.selectedOptions[0].dataset.price || 0);
    total += masaPrice;
    if (masaPrice > 0) {
      details.push({
        name: `Masa: ${masa.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}`,
        price: masaPrice,
      });
    }
  }
  // Relleno
  const relleno = document.getElementById("relleno");
  if (relleno.value) {
    const rellenoPrice = parseInt(
      relleno.selectedOptions[0].dataset.price || 0,
    );
    total += rellenoPrice;
    if (rellenoPrice > 0) {
      details.push({
        name: `Relleno: ${relleno.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}`,
        price: rellenoPrice,
      });
    }
  }
  // Cobertura
  const cobertura = document.getElementById("cobertura");
  if (cobertura.value) {
    const coberturaPrice = parseInt(
      cobertura.selectedOptions[0].dataset.price || 0,
    );
    total += coberturaPrice;
    if (coberturaPrice > 0) {
      details.push({
        name: `Cobertura: ${cobertura.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}`,
        price: coberturaPrice,
      });
    }
  }
  // Decoraciones
  document
    .querySelectorAll('input[name="decoracion"]:checked')
    .forEach((checkbox) => {
      const price = parseInt(checkbox.dataset.price);
      total += price;
      details.push({
        name: checkbox.nextElementSibling.textContent.replace(
          /\(\+₡[\d,]+\)/,
          "",
        ),
        price: price,
      });
    });
  // Flores
  if (floresNaturales > 0) {
    const precioFloresNaturales = floresNaturales * 1000;
    total += precioFloresNaturales;
    details.push({
      name: `Flores Naturales (${floresNaturales} unidades)`,
      price: precioFloresNaturales,
    });
  }
  if (floresArtificiales > 0) {
    const precioFloresArtificiales = floresArtificiales * 200;
    total += precioFloresArtificiales;
    details.push({
      name: `Flores Artificiales (${floresArtificiales} unidades)`,
      price: precioFloresArtificiales,
    });
  }
  if (floresAzucar > 0) {
    const precioFloresAzucar = floresAzucar * 2500;
    total += precioFloresAzucar;
    details.push({
      name: `Flores de Azúcar (${floresAzucar} unidades)`,
      price: precioFloresAzucar,
    });
  }
  // Actualizar el precio total en la pantalla
  document.getElementById("total-price").textContent = total.toLocaleString();
  // Mostrar desglose
  const priceDetails = document.getElementById("price-details");
  priceDetails.innerHTML = "";
  details.forEach((item) => {
    const div = document.createElement("div");
    div.className = "price-item";
    div.innerHTML = `<span>${item.name}</span><span>₡${item.price.toLocaleString()}</span>`;
    priceDetails.appendChild(div);
  });
  if (details.length > 0) {
    const totalDiv = document.createElement("div");
    totalDiv.className = "price-item";
    totalDiv.innerHTML = `<span><strong>TOTAL</strong></span><span><strong>₡${total.toLocaleString()}</strong></span>`;
    priceDetails.appendChild(totalDiv);
  }
}
// Event listeners para recalcular automáticamente
document.getElementById("masa").addEventListener("change", calculateTotal);
document.getElementById("relleno").addEventListener("change", calculateTotal);
document.getElementById("cobertura").addEventListener("change", calculateTotal);
document.querySelectorAll('input[name="decoracion"]').forEach((checkbox) => {
  checkbox.addEventListener("change", calculateTotal);
});

function generarCotizacion() {
  const total = document.getElementById("total-price").textContent;
  const nombre = document.getElementById("nombre").value.trim();
  const fechaRetiro = document.getElementById("fecha-retiro").value;
  const horaRetiro = document.getElementById("hora-retiro").value;
  if (total == "0" || !selectedSize) {
    alert("Por favor selecciona al menos el tamaño del pastel para continuar");
    return;
  }
  if (!nombre) {
    alert("Por favor ingresa tu nombre");
    return;
  }
  if (!fechaRetiro) {
    alert("Por favor selecciona la fecha de retiro");
    return;
  }
  if (!horaRetiro) {
    alert("Por favor selecciona la hora de retiro");
    return;
  }
  // Generar resumen detallado
  let resumen = `<div style="background: white; padding: 20px; border-radius: 10px; border: 2px solid #40E0D0;">`;
  resumen += `<h4 style="color: #FFB6C1; margin-bottom: 15px;">🎂 Tu Pastel Personalizado - Dulce Encanto</h4>`;
  // Información del cliente
  resumen += `<div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px;">`;
  resumen += `<p><strong>👤 Cliente:</strong> ${nombre}</p>`;
  // Formatear fecha
  const fechaObj = new Date(fechaRetiro + "T00:00:00");
  const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  resumen += `<p><strong>📅 Fecha de Retiro:</strong> ${fechaFormateada}</p>`;
  resumen += `<p><strong>🕐 Hora de Retiro:</strong> ${document.getElementById("hora-retiro").selectedOptions[0].text}</p>`;
  resumen += `</div>`;
  if (selectedSize) {
    const sizeNames = {
      "16cm": "16cm (8 porciones)",
      "18cm": "18cm (15 porciones)",
      "22cm": "22cm (24 porciones)",
      "26cm": "26cm (30 porciones)",
    };
    resumen += `<p><strong>📏 Tamaño:</strong> ${sizeNames[selectedSize]} - ₡${selectedSizePrice.toLocaleString()}</p>`;
  }
  const masa = document.getElementById("masa");
  if (masa.value) {
    const masaPrice = parseInt(masa.selectedOptions[0].dataset.price || 0);
    resumen += `<p><strong>🍰 Masa:</strong> ${masa.selectedOptions[0].text}`;
    if (masaPrice > 0) resumen += ` - ₡${masaPrice.toLocaleString()}`;
    resumen += `</p>`;
  }
  const relleno = document.getElementById("relleno");
  if (relleno.value) {
    const rellenoPrice = parseInt(
      relleno.selectedOptions[0].dataset.price || 0,
    );
    resumen += `<p><strong>🍯 Relleno:</strong> ${relleno.selectedOptions[0].text}`;
    if (rellenoPrice > 0) resumen += ` - ₡${rellenoPrice.toLocaleString()}`;
    resumen += `</p>`;
  }
  const cobertura = document.getElementById("cobertura");
  if (cobertura.value) {
    const coberturaPrice = parseInt(
      cobertura.selectedOptions[0].dataset.price || 0,
    );
    resumen += `<p><strong>✨ Cobertura:</strong> ${cobertura.selectedOptions[0].text}`;
    if (coberturaPrice > 0) resumen += ` - ₡${coberturaPrice.toLocaleString()}`;
    resumen += `</p>`;
  }
  const decoraciones = Array.from(
    document.querySelectorAll('input[name="decoracion"]:checked'),
  );
  if (decoraciones.length > 0) {
    resumen += `<p><strong>🎨 Decoraciones:</strong></p><ul>`;
    decoraciones.forEach((cb) => {
      const price = parseInt(cb.dataset.price);
      resumen += `<li>${cb.nextElementSibling.textContent.replace(/\(\+₡[\d,]+\)/, "")} - ₡${price.toLocaleString()}</li>`;
    });
    resumen += `</ul>`;
  }
  // Mostrar flores si las hay
  let floresTexto = [];
  if (floresNaturales > 0)
    floresTexto.push(
      `${floresNaturales} Flores Naturales - ₡${(floresNaturales * 1000).toLocaleString()}`,
    );
  if (floresArtificiales > 0)
    floresTexto.push(
      `${floresArtificiales} Flores Artificiales - ₡${(floresArtificiales * 200).toLocaleString()}`,
    );
  if (floresAzucar > 0)
    floresTexto.push(
      `${floresAzucar} Flores de Azúcar - ₡${(floresAzucar * 2500).toLocaleString()}`,
    );
  if (floresTexto.length > 0) {
    resumen += `<p><strong>🌸 Flores:</strong></p><ul>`;
    floresTexto.forEach((flor) => {
      resumen += `<li>${flor}</li>`;
    });
    resumen += `</ul>`;
  }
  const comentarios = document.getElementById("comentarios").value;
  if (comentarios.trim()) {
    resumen += `<p><strong>💬 Comentarios especiales:</strong> ${comentarios}</p>`;
  }
  resumen += `<div style="background: #FFB6C1; color: white; padding: 15px; border-radius: 8px; text-align: center; margin-top: 20px;">`;
  resumen += `<h3>💰 PRECIO TOTAL: ₡${total}</h3>`;
  resumen += `</div>`;
  resumen += `</div>`;
  document.getElementById("summary-content").innerHTML = resumen;
  document.getElementById("summary").style.display = "block";
  document.getElementById("whatsapp-btn").style.display = "block";
  // Scroll hacia el resumen suavemente
  document.getElementById("summary").scrollIntoView({
    behavior: "smooth",
  });
}

function enviarWhatsApp() {
  const total = document.getElementById("total-price").textContent;
  const nombre = document.getElementById("nombre").value.trim();
  const fechaRetiro = document.getElementById("fecha-retiro").value;
  const horaRetiro = document.getElementById("hora-retiro").value;
  if (total == "0" || !selectedSize || !nombre || !fechaRetiro || !horaRetiro) {
    alert("Por favor completa todos los datos requeridos antes de enviar");
    return;
  }
  // Crear mensaje para WhatsApp
  let mensaje = "🎂 *COTIZACIÓN - Dulce Encanto* 🎂\n\n";
  mensaje += "👋 ¡Hola! Me interesa hacer un pedido:\n\n";
  // Información del cliente
  mensaje += `👤 *Cliente:* ${nombre}\n`;
  // Formatear fecha
  const fechaObj = new Date(fechaRetiro + "T00:00:00");
  const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  mensaje += `📅 *Fecha de Retiro:* ${fechaFormateada}\n`;
  mensaje += `🕐 *Hora de Retiro:* ${document.getElementById("hora-retiro").selectedOptions[0].text}\n\n`;
  mensaje += "🎂 *DETALLES DEL PASTEL:*\n";
  if (selectedSize) {
    const sizeNames = {
      "16cm": "16cm (8 porciones)",
      "18cm": "18cm (15 porciones)",
      "22cm": "22cm (24 porciones)",
      "26cm": "26cm (30 porciones)",
    };
    mensaje += `📏 *Tamaño:* ${sizeNames[selectedSize]}\n`;
  }
  const masa = document.getElementById("masa");
  if (masa.value) {
    mensaje += `🍰 *Masa:* ${masa.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}\n`;
  }
  const relleno = document.getElementById("relleno");
  if (relleno.value) {
    mensaje += `🍯 *Relleno:* ${relleno.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}\n`;
  }
  const cobertura = document.getElementById("cobertura");
  if (cobertura.value) {
    mensaje += `✨ *Cobertura:* ${cobertura.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}\n`;
  }
  const decoraciones = Array.from(
    document.querySelectorAll('input[name="decoracion"]:checked'),
  );
  if (decoraciones.length > 0) {
    mensaje += `\n🎨 *Decoraciones:*\n`;
    decoraciones.forEach((cb) => {
      mensaje += `• ${cb.nextElementSibling.textContent.replace(/\(\+₡[\d,]+\)/, "")}\n`;
    });
  }
  // Agregar flores si las hay
  if (floresNaturales > 0 || floresArtificiales > 0 || floresAzucar > 0) {
    mensaje += `\n🌸 *Flores:*\n`;
    if (floresNaturales > 0)
      mensaje += `• ${floresNaturales} Flores Naturales\n`;
    if (floresArtificiales > 0)
      mensaje += `• ${floresArtificiales} Flores Artificiales\n`;
    if (floresAzucar > 0) mensaje += `• ${floresAzucar} Flores de Azúcar\n`;
  }
  const comentarios = document.getElementById("comentarios").value;
  if (comentarios.trim()) {
    mensaje += `\n💬 *Detalles especiales:*\n${comentarios}\n`;
  }
  mensaje += `\n💰 *PRECIO TOTAL: ₡${total}*\n\n`;
  mensaje +=
    "📸 *IMPORTANTE:* Te voy a enviar también una imagen de referencia del pastel que deseo, junto con cualquier información adicional.\n\n";
  mensaje += "¡Gracias por elegir Dulce Encanto! 🏠✨";
  // Codificar mensaje para URL
  const mensajeCodificado = encodeURIComponent(mensaje);
  const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;
  // Abrir WhatsApp
  window.open(urlWhatsApp, "_blank");
}
// Inicializar calculadora
calculateTotal();
const fechaRetiro = document.getElementById("fecha-retiro");
const fechasBloqueadas = [
  //"2026-05-29",
  //"2026-05-30",
  //"2026-06-05",
  //"2026-06-06",
  //"2026-06-07"
];

function fechaNoDisponible(fecha) {
  const d = new Date(fecha + "T00:00:00");
  const diaSemana = d.getDay();
  const vacacionesJulio = fecha >= "2026-07-02" && fecha <= "2026-07-12";
  return diaSemana === 1 || fechasBloqueadas.includes(fecha) || vacacionesJulio;
}
fechaRetiro.addEventListener("change", function () {
  // if (fechaNoDisponible(this.value)) {
  //   alert("Esta fecha no está disponible para retiros.");
  //   this.value = "";
  // }
});

// ============= VARIABLES Y FUNCIONES PARA TORTAS FRÍAS =============
let selectedSizeTF = null;
let selectedSizePriceTF = 0;

// Manejar selección de tamaño para Tortas Frías
document
  .querySelectorAll("#tortas-frias-sizes .size-option")
  .forEach((option) => {
    option.addEventListener("click", function () {
      document
        .querySelectorAll("#tortas-frias-sizes .size-option")
        .forEach((opt) => opt.classList.remove("selected"));
      this.classList.add("selected");
      selectedSizeTF = this.dataset.size;
      selectedSizePriceTF = parseInt(this.dataset.price);
      calculateTotalTortasFrias();
    });
  });

// Calcular Total para Cupcakes automáticamente
function calculateTotalCupcakes() {
  let total = 0;
  let details = [];
  const cantidad =
    parseInt(document.getElementById("cupcakes-cantidad").value) || 1;

  // Sabor de masa
  const masa = document.getElementById("cupcakes-masa");
  if (masa.value) {
    const masaPrice = parseInt(masa.selectedOptions[0].dataset.price || 0);
    total += masaPrice * cantidad;
    if (masaPrice > 0) {
      details.push({
        name: `Masa: ${masa.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")} (x${cantidad})`,
        price: masaPrice * cantidad,
      });
    }
  }

  // Relleno
  const relleno = document.getElementById("cupcakes-relleno");
  if (relleno.value) {
    const rellenoPrice = parseInt(
      relleno.selectedOptions[0].dataset.price || 0,
    );
    total += rellenoPrice * cantidad;
    if (rellenoPrice > 0) {
      details.push({
        name: `Relleno: ${relleno.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")} (x${cantidad})`,
        price: rellenoPrice * cantidad,
      });
    }
  }

  // Actualizar el precio total en la pantalla
  document.getElementById("cupcakes-total-price").textContent =
    total.toLocaleString();

  // Mostrar desglose
  const priceDetails = document.getElementById("cupcakes-price-details");
  priceDetails.innerHTML = "";
  details.forEach((item) => {
    const div = document.createElement("div");
    div.className = "price-item";
    div.innerHTML = `<span>${item.name}</span><span>₡${item.price.toLocaleString()}</span>`;
    priceDetails.appendChild(div);
  });

  if (details.length > 0) {
    const totalDiv = document.createElement("div");
    totalDiv.className = "price-item";
    totalDiv.innerHTML = `<span><strong>TOTAL</strong></span><span><strong>₡${total.toLocaleString()}</strong></span>`;
    priceDetails.appendChild(totalDiv);
  }
}

// Event listeners para recalcular automáticamente Cupcakes
document
  .getElementById("cupcakes-masa")
  .addEventListener("change", calculateTotalCupcakes);
document
  .getElementById("cupcakes-relleno")
  .addEventListener("change", calculateTotalCupcakes);
document
  .getElementById("cupcakes-cantidad")
  .addEventListener("input", calculateTotalCupcakes);

function generarCotizacionCupcakes() {
  const cantidad =
    parseInt(document.getElementById("cupcakes-cantidad").value) || 1;
  const total = document.getElementById("cupcakes-total-price").textContent;
  const nombre = document.getElementById("cupcakes-nombre").value.trim();
  const fechaRetiro = document.getElementById("cupcakes-fecha-retiro").value;
  const horaRetiro = document.getElementById("cupcakes-hora-retiro").value;

  if (total == "0") {
    alert("Por favor selecciona al menos un sabor o relleno para tus cupcakes");
    return;
  }
  if (!nombre) {
    alert("Por favor ingresa tu nombre");
    return;
  }
  if (!fechaRetiro) {
    alert("Por favor selecciona la fecha de retiro");
    return;
  }
  if (!horaRetiro) {
    alert("Por favor selecciona la hora de retiro");
    return;
  }

  // Generar resumen detallado
  let resumen = `<div style="background: white; padding: 20px; border-radius: 10px; border: 2px solid #8ba194;">`;
  resumen += `<h4 style="color: #db9aa0; margin-bottom: 15px;">🧁 Tus Cupcakes Personalizados - Dulce Encanto</h4
      >`;

  // Información del cliente
  resumen += `<div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px;">`;
  resumen += `<p><strong>👤 Cliente:</strong> ${nombre}</p>`;
  // Formatear fecha
  const fechaObj = new Date(fechaRetiro + "T00:00:00");
  const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  resumen += `<p><strong>📅 Fecha de Retiro:</strong> ${fechaFormateada}</p>`;
  resumen += `<p><strong>🕐 Hora de Retiro:</strong> ${document.getElementById("cupcakes-hora-retiro").selectedOptions[0].text}</p>`;

  resumen += `</div>`;
  if (cantidad) {
    resumen += `<p><strong>🧁 Cantidad:</strong> ${cantidad} cupcakes</p>`;
  }
  const masa = document.getElementById("cupcakes-masa");
  if (masa.value) {
    const masaPrice = parseInt(masa.selectedOptions[0].dataset.price || 0);
    resumen += `<p><strong>🍰 Masa:</strong> ${masa.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}</p>`;
  }
  const relleno = document.getElementById("cupcakes-relleno");
  if (relleno.value) {
    const rellenoPrice = parseInt(
      relleno.selectedOptions[0].dataset.price || 0,
    );
    resumen += `<p><strong>🍯 Relleno:</strong> ${relleno.selectedOptions[0].text.replace(
      /\(\+₡[\d,]+\)/,
      "",
    )}</p>`;
  }

  const comentarios = document.getElementById("cupcakes-comentarios").value;
  if (comentarios.trim()) {
    resumen += `<p><strong>💬 Comentarios especiales:</strong> ${comentarios}</p>`;
  }
  resumen += `<div style="background: #FFB6C1; color: white; padding: 15px; border-radius: 8px; text-align: center; margin-top: 20px;">`;
  resumen += `<h3>💰 PRECIO TOTAL: ₡${total}</h3>`;
  resumen += `</div>`;
  resumen += `</div>`;

  document.getElementById("cupcakes-summary-content").innerHTML = resumen;
  document.getElementById("cupcakes-summary").style.display = "block";
  document.getElementById("cupcakes-whatsapp-btn").style.display = "block";

  // Scroll hacia el resumen suavemente
  document.getElementById("cupcakes-summary").scrollIntoView({
    behavior: "smooth",
  });
}

// Calcular total para Tortas Frías automáticamente
function calculateTotalTortasFrias() {
  let total = selectedSizePriceTF;
  let details = [];

  // Agregar precio base
  if (selectedSizeTF) {
    const sizeNames = {
      "16cm": "16cm (8 porciones)",
      "18cm": "18cm (15 porciones)",
      "22cm": "22cm (24 porciones)",
      "26cm": "26cm (30 porciones)",
    };
    details.push({
      name: sizeNames[selectedSizeTF],
      price: selectedSizePriceTF,
    });
  }

  // Sabor de masa
  const tfMasa = document.getElementById("tf-masa");
  if (tfMasa.value) {
    const masaPrice = parseInt(tfMasa.selectedOptions[0].dataset.price || 0);
    total += masaPrice;
    if (masaPrice > 0) {
      details.push({
        name: `Masa: ${tfMasa.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}`,
        price: masaPrice,
      });
    }
  }

  // Relleno
  const tfRelleno = document.getElementById("tf-relleno");
  if (tfRelleno.value) {
    const rellenoPrice = parseInt(
      tfRelleno.selectedOptions[0].dataset.price || 0,
    );
    total += rellenoPrice;
    if (rellenoPrice > 0) {
      details.push({
        name: `Relleno: ${tfRelleno.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}`,
        price: rellenoPrice,
      });
    }
  }

  // Actualizar el precio total en la pantalla
  document.getElementById("tf-total-price").textContent =
    total.toLocaleString();

  // Mostrar desglose
  const priceDetails = document.getElementById("tf-price-details");
  priceDetails.innerHTML = "";
  details.forEach((item) => {
    const div = document.createElement("div");
    div.className = "price-item";
    div.innerHTML = `<span>${item.name}</span><span>₡${item.price.toLocaleString()}</span>`;
    priceDetails.appendChild(div);
  });

  if (details.length > 0) {
    const totalDiv = document.createElement("div");
    totalDiv.className = "price-item";
    totalDiv.innerHTML = `<span><strong>TOTAL</strong></span><span><strong>₡${total.toLocaleString()}</strong></span>`;
    priceDetails.appendChild(totalDiv);
  }
}

// Event listeners para recalcular automáticamente Tortas Frías
document
  .getElementById("tf-masa")
  .addEventListener("change", calculateTotalTortasFrias);
document
  .getElementById("tf-relleno")
  .addEventListener("change", calculateTotalTortasFrias);

function generarCotizacionTortasFrias() {
  const total = document.getElementById("tf-total-price").textContent;
  const nombre = document.getElementById("tf-nombre").value.trim();
  const fechaRetiro = document.getElementById("tf-fecha-retiro").value;
  const horaRetiro = document.getElementById("tf-hora-retiro").value;

  if (total == "0" || !selectedSizeTF) {
    alert(
      "Por favor selecciona al menos el tamaño de la torta fría para continuar",
    );
    return;
  }
  if (!nombre) {
    alert("Por favor ingresa tu nombre");
    return;
  }
  if (!fechaRetiro) {
    alert("Por favor selecciona la fecha de retiro");
    return;
  }
  if (!horaRetiro) {
    alert("Por favor selecciona la hora de retiro");
    return;
  }

  // Generar resumen detallado
  let resumen = `<div style="background: white; padding: 20px; border-radius: 10px; border: 2px solid #8ba194;">`;
  resumen += `<h4 style="color: #db9aa0; margin-bottom: 15px;">🍰 Tu Torta Fría Personalizada - Dulce Encanto</h4>`;

  // Información del cliente
  resumen += `<div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px;">`;
  resumen += `<p><strong>👤 Cliente:</strong> ${nombre}</p>`;

  // Formatear fecha
  const fechaObj = new Date(fechaRetiro + "T00:00:00");
  const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  resumen += `<p><strong>📅 Fecha de Retiro:</strong> ${fechaFormateada}</p>`;
  resumen += `<p><strong>🕐 Hora de Retiro:</strong> ${document.getElementById("tf-hora-retiro").selectedOptions[0].text}</p>`;
  resumen += `</div>`;

  if (selectedSizeTF) {
    const sizeNames = {
      "16cm": "16cm (8 porciones)",
      "18cm": "18cm (15 porciones)",
      "22cm": "22cm (24 porciones)",
      "26cm": "26cm (30 porciones)",
    };
    resumen += `<p><strong>📏 Tamaño:</strong> ${sizeNames[selectedSizeTF]} - ₡${selectedSizePriceTF.toLocaleString()}</p>`;
  }

  const tfMasa = document.getElementById("tf-masa");
  if (tfMasa.value) {
    const masaPrice = parseInt(tfMasa.selectedOptions[0].dataset.price || 0);
    resumen += `<p><strong>🍰 Masa:</strong> ${tfMasa.selectedOptions[0].text}`;
    if (masaPrice > 0) resumen += ` - ₡${masaPrice.toLocaleString()}`;
    resumen += `</p>`;
  }

  const tfRelleno = document.getElementById("tf-relleno");
  if (tfRelleno.value) {
    const rellenoPrice = parseInt(
      tfRelleno.selectedOptions[0].dataset.price || 0,
    );
    resumen += `<p><strong>🍯 Relleno:</strong> ${tfRelleno.selectedOptions[0].text}`;
    if (rellenoPrice > 0) resumen += ` - ₡${rellenoPrice.toLocaleString()}`;
    resumen += `</p>`;
  }

  const comentarios = document.getElementById("tf-comentarios").value;
  if (comentarios.trim()) {
    resumen += `<p><strong>💬 Comentarios especiales:</strong> ${comentarios}</p>`;
  }

  resumen += `<div style="background: linear-gradient(135deg, #ffb0cc, #db9aa0); color: white; padding: 15px; border-radius: 8px; text-align: center; margin-top: 20px;">`;
  resumen += `<h3>💰 PRECIO TOTAL: ₡${total}</h3>`;
  resumen += `</div>`;
  resumen += `</div>`;

  document.getElementById("tf-summary-content").innerHTML = resumen;
  document.getElementById("tf-summary").style.display = "block";
  document.getElementById("tf-whatsapp-btn").style.display = "block";

  // Scroll hacia el resumen suavemente
  document.getElementById("tf-summary").scrollIntoView({
    behavior: "smooth",
  });
}

function enviarWhatsAppCupcakes() {
  const total = document.getElementById("cupcakes-total-price").textContent;
  const nombre = document.getElementById("cupcakes-nombre").value.trim();
  const fechaRetiro = document.getElementById("cupcakes-fecha-retiro").value;
  const horaRetiro = document.getElementById("cupcakes-hora-retiro").value;

  if (total == "0" || !nombre || !fechaRetiro || !horaRetiro) {
    alert("Por favor completa todos los datos requeridos antes de enviar");
    return;
  }

  // Crear mensaje para WhatsApp
  let mensaje = "🧁 *COTIZACIÓN - CUPCAKES - Dulce Encanto* 🧁\n\n";
  mensaje += "👋 ¡Hola! Me interesa hacer un pedido de cupcakes:\n\n";

  // Información del cliente
  mensaje += `👤 *Cliente:* ${nombre}\n`;

  // Formatear fecha
  const fechaObj = new Date(fechaRetiro + "T00:00:00");
  const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  mensaje += `📅 *Fecha de Retiro:* ${fechaFormateada}\n`;
  mensaje += `🕐 *Hora de Retiro:* ${document.getElementById("cupcakes-hora-retiro").selectedOptions[0].text}\n\n`;

  mensaje += "🧁 *DETALLES DE LOS CUPCAKES:*\n";
  const masa = document.getElementById("cupcakes-masa");
  if (masa.value) {
    mensaje += `🍰 *Masa:* ${masa.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}\n`;
  }
  const relleno = document.getElementById("cupcakes-relleno");
  if (relleno.value) {
    mensaje += `🍯 *Relleno:* ${relleno.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}\n`;
  }
  const cantidad = document.getElementById("cupcakes-cantidad").value;
  mensaje += `\n�️ *Cantidad:* ${cantidad} cupcakes\n`;
  const comentarios = document.getElementById("cupcakes-comentarios").value;
  if (comentarios.trim()) {
    mensaje += `\n💬 *Detalles especiales:*\n${comentarios}\n`;
  }

  mensaje += `\n💰 *PRECIO TOTAL: ₡${total}*\n\n`;
  mensaje +=
    "📸 *IMPORTANTE:* Te voy a enviar también una imagen de referencia de los cupcakes que deseo, junto con cualquier información adicional.\n\n";
  mensaje += "¡Gracias por elegir Dulce Encanto! 🏠✨";

  // Codificar mensaje para URL
  const mensajeCodificado = encodeURIComponent(mensaje);
  const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;

  // Abrir WhatsApp
  window.open(urlWhatsApp, "_blank");
}

// ============= VARIABLES Y FUNCIONES PARA COOKIES (GALLETAS) =============
function calculateTotalCookies() {
  let total = 0;
  let details = [];

  const tamano = document.getElementById("cookies-tamano");
  const cantidad = parseInt(document.getElementById("cookies-cantidad").value) || 1;

  if (tamano && tamano.value) {
    const precioTamano = parseInt(tamano.selectedOptions[0].dataset.price || 0);
    total += precioTamano * cantidad;
    details.push({
      name: `${tamano.selectedOptions[0].text} (x${cantidad})`,
      price: precioTamano * cantidad,
    });
  }

  // Actualizar el precio total en la pantalla
  const totalEl = document.getElementById("cookies-total-price");
  if (totalEl) totalEl.textContent = total.toLocaleString();

  // Mostrar desglose
  const priceDetails = document.getElementById("cookies-price-details");
  if (priceDetails) {
    priceDetails.innerHTML = "";
    details.forEach((item) => {
      const div = document.createElement("div");
      div.className = "price-item";
      div.innerHTML = `<span>${item.name}</span><span>₡${item.price.toLocaleString()}</span>`;
      priceDetails.appendChild(div);
    });

    if (details.length > 0) {
      const totalDiv = document.createElement("div");
      totalDiv.className = "price-item";
      totalDiv.innerHTML = `<span><strong>TOTAL</strong></span><span><strong>₡${total.toLocaleString()}</strong></span>`;
      priceDetails.appendChild(totalDiv);
    }
  }
}

function generarCotizacionCookies() {
  const total = document.getElementById("cookies-total-price").textContent;
  const nombre = document.getElementById("cookies-nombre").value.trim();
  const fechaRetiro = document.getElementById("cookies-fecha-retiro").value;
  const horaRetiro = document.getElementById("cookies-hora-retiro").value;

  if (total == "0") {
    alert("Por favor selecciona al menos el tamaño y la cantidad de galletas para continuar");
    return;
  }
  if (!nombre) {
    alert("Por favor ingresa tu nombre");
    return;
  }
  if (!fechaRetiro) {
    alert("Por favor selecciona la fecha de retiro");
    return;
  }
  if (!horaRetiro) {
    alert("Por favor selecciona la hora de retiro");
    return;
  }

  // Generar resumen detallado
  let resumen = `<div style="background: white; padding: 20px; border-radius: 10px; border: 2px solid #f4c2c2;">`;
  resumen += `<h4 style="color: #c76b6b; margin-bottom: 15px;">🍪 Tus Galletas Personalizadas - Dulce Encanto</h4>`;
  resumen += `<div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px;">`;
  resumen += `<p><strong>👤 Cliente:</strong> ${nombre}</p>`;
  const fechaObj = new Date(fechaRetiro + "T00:00:00");
  const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  resumen += `<p><strong>📅 Fecha de Retiro:</strong> ${fechaFormateada}</p>`;
  resumen += `<p><strong>🕐 Hora de Retiro:</strong> ${document.getElementById("cookies-hora-retiro").selectedOptions[0].text}</p>`;
  resumen += `</div>`;

  const tamano = document.getElementById("cookies-tamano");
  const cantidad = parseInt(document.getElementById("cookies-cantidad").value) || 1;
  if (tamano && tamano.value) {
    const precioTamano = parseInt(tamano.selectedOptions[0].dataset.price || 0);
    resumen += `<p><strong>📏 Tamaño:</strong> ${tamano.selectedOptions[0].text} (x${cantidad}) - ₡${(precioTamano * cantidad).toLocaleString()}</p>`;
  }

  const comentarios = document.getElementById("cookies-comentarios").value;
  if (comentarios.trim()) {
    resumen += `<p><strong>💬 Comentarios especiales:</strong> ${comentarios}</p>`;
  }

  resumen += `<div style="background: #FFB6C1; color: white; padding: 15px; border-radius: 8px; text-align: center; margin-top: 20px;">`;
  resumen += `<h3>💰 PRECIO TOTAL: ₡${total}</h3>`;
  resumen += `</div>`;
  resumen += `</div>`;

  document.getElementById("cookies-summary-content").innerHTML = resumen;
  document.getElementById("cookies-summary").style.display = "block";
  document.getElementById("cookies-whatsapp-btn").style.display = "block";

  // Scroll hacia el resumen suavemente
  document.getElementById("cookies-summary").scrollIntoView({
    behavior: "smooth",
  });
}

function enviarWhatsAppCookies() {
  const total = document.getElementById("cookies-total-price").textContent;
  const nombre = document.getElementById("cookies-nombre").value.trim();
  const fechaRetiro = document.getElementById("cookies-fecha-retiro").value;
  const horaRetiro = document.getElementById("cookies-hora-retiro").value;

  if (total == "0" || !nombre || !fechaRetiro || !horaRetiro) {
    alert("Por favor completa todos los datos requeridos antes de enviar");
    return;
  }

  let mensaje = "🍪 *COTIZACIÓN - GALLETAS - Dulce Encanto* 🍪\n\n";
  mensaje += "👋 ¡Hola! Me interesa hacer un pedido de galletas:\n\n";
  mensaje += `👤 *Cliente:* ${nombre}\n`;
  const fechaObj = new Date(fechaRetiro + "T00:00:00");
  const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  mensaje += `📅 *Fecha de Retiro:* ${fechaFormateada}\n`;
  mensaje += `🕐 *Hora de Retiro:* ${document.getElementById("cookies-hora-retiro").selectedOptions[0].text}\n\n`;

  mensaje += "🍪 *DETALLES DE LAS GALLETAS:*\n";
  const tamano = document.getElementById("cookies-tamano");
  const cantidad = document.getElementById("cookies-cantidad").value;
  if (tamano && tamano.value) {
    mensaje += `📏 *Tamaño:* ${tamano.selectedOptions[0].text} (x${cantidad})\n`;
  }
  const comentarios = document.getElementById("cookies-comentarios").value;
  if (comentarios.trim()) {
    mensaje += `\n💬 *Detalles especiales:*\n${comentarios}\n`;
  }

  mensaje += `\n💰 *PRECIO TOTAL: ₡${total}*\n\n`;
  mensaje += "¡Gracias por elegir Dulce Encanto! 🏠✨";

  const mensajeCodificado = encodeURIComponent(mensaje);
  const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;
  window.open(urlWhatsApp, "_blank");
}

// Event listeners para recalcular automáticamente Cookies
document.getElementById("cookies-tamano").addEventListener("change", calculateTotalCookies);
document.getElementById("cookies-cantidad").addEventListener("input", calculateTotalCookies);

// Inicializar calculadora de Cookies
calculateTotalCookies();

// Botón flotante de WhatsApp: registrar listener cuando el DOM esté listo
function registerFloatingWhatsApp() {
  const floatingWhatsApp = document.getElementById("floating-whatsapp");
  if (!floatingWhatsApp) return;
  floatingWhatsApp.addEventListener("click", function (e) {
    e.preventDefault();
    const defaultMsg = "Quiero información de los productos de Dulce Encanto";
    const mensajeCodificado = encodeURIComponent(defaultMsg);
    const urlWhatsAppFloating = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;
    window.open(urlWhatsAppFloating, "_blank");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", registerFloatingWhatsApp);
} else {
  registerFloatingWhatsApp();
}

function enviarWhatsAppTortasFrias() {
  const total = document.getElementById("tf-total-price").textContent;
  const nombre = document.getElementById("tf-nombre").value.trim();
  const fechaRetiro = document.getElementById("tf-fecha-retiro").value;
  const horaRetiro = document.getElementById("tf-hora-retiro").value;

  if (
    total == "0" ||
    !selectedSizeTF ||
    !nombre ||
    !fechaRetiro ||
    !horaRetiro
  ) {
    alert("Por favor completa todos los datos requeridos antes de enviar");
    return;
  }

  // Crear mensaje para WhatsApp
  let mensaje = "🍰 *COTIZACIÓN - TORTA FRÍA - Dulce Encanto* 🍰\n\n";
  mensaje += "👋 ¡Hola! Me interesa hacer un pedido de torta fría:\n\n";

  // Información del cliente
  mensaje += `👤 *Cliente:* ${nombre}\n`;

  // Formatear fecha
  const fechaObj = new Date(fechaRetiro + "T00:00:00");
  const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  mensaje += `📅 *Fecha de Retiro:* ${fechaFormateada}\n`;
  mensaje += `🕐 *Hora de Retiro:* ${document.getElementById("tf-hora-retiro").selectedOptions[0].text}\n\n`;

  mensaje += "🍰 *DETALLES DE LA TORTA FRÍA:*\n";
  if (selectedSizeTF) {
    const sizeNames = {
      "16cm": "16cm (8 porciones)",
      "18cm": "18cm (15 porciones)",
      "22cm": "22cm (24 porciones)",
      "26cm": "26cm (30 porciones)",
    };
    mensaje += `📏 *Tamaño:* ${sizeNames[selectedSizeTF]}\n`;
  }

  const tfMasa = document.getElementById("tf-masa");
  if (tfMasa.value) {
    mensaje += `🍰 *Masa:* ${tfMasa.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}\n`;
  }

  const tfRelleno = document.getElementById("tf-relleno");
  if (tfRelleno.value) {
    mensaje += `🍯 *Relleno:* ${tfRelleno.selectedOptions[0].text.replace(/\(\+₡[\d,]+\)/, "")}\n`;
  }

  const comentarios = document.getElementById("tf-comentarios").value;
  if (comentarios.trim()) {
    mensaje += `\n💬 *Detalles especiales:*\n${comentarios}\n`;
  }

  mensaje += `\n💰 *PRECIO TOTAL: ₡${total}*\n\n`;
  mensaje +=
    "📸 *IMPORTANTE:* Te voy a enviar también una imagen de referencia de la torta que deseo, junto con cualquier información adicional.\n\n";
  mensaje += "¡Gracias por elegir Dulce Encanto! 🏠✨";

  // Codificar mensaje para URL
  const mensajeCodificado = encodeURIComponent(mensaje);
  const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;

  // Abrir WhatsApp
  window.open(urlWhatsApp, "_blank");
}

// Inicializar calculadora de Tortas Frías
calculateTotalTortasFrias();

// Inicializar calculadora de Cupcakes
calculateTotalCupcakes();

const fechaRetiroTF = document.getElementById("tf-fecha-retiro");
// fechaRetiroTF.addEventListener("change", function() {
//   if (fechaNoDisponible(this.value)) {
//     alert("Esta fecha no está disponible para retiros.");
//     this.value = "";
//   }
// });
