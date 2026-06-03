document
  .getElementById("btn-prediccion")
  .addEventListener("click", obtenerPrediccion);

async function obtenerPrediccion() {
  const signoSeleccionado = document.getElementById("signo-selector").value;
  const cacheResultado = document.getElementById("zodiaco-result");

  if (!signoSeleccionado) {
    cacheResultado.innerHTML =
      "<span class='text-result'>Por favor, selecciona un signo válido.</span>";
    return;
  }

  cacheResultado.innerHTML = "Consultando a los astros... 🌟";

  try {
    const apiUrl =
      "https://corsproxy.io/?" +
      encodeURIComponent(
        `https://freehoroscopeapi.com/api/v1/get-horoscope/daily?sign=${signoSeleccionado}`,
      );

    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Error en la respuesta del servidor");

    const data = await response.json();

   
    cacheResultado.innerHTML = `
      <p><strong>Signo:</strong> ${data.data.sign.toUpperCase()}</p>
      <p><strong>Fecha:</strong> ${data.data.date}</p>
      <p class='text-result'>${data.data.horoscope}</p>
    `;
  } catch (error) {
    console.error("Error al obtener la predicción:", error);
    cacheResultado.innerHTML =
      "<span class='text-result'>Error al conectar con los astros. Inténtalo de nuevo más tarde.</span>";
  }
}
