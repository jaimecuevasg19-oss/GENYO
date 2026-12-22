
const GENIO = {
  nombre: "GENIO",

  responder(mensaje) {
    const texto = mensaje
  .toLowerCase()
  .trim()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[¿?¡!,.;:]/g, "")
  .replace(/\bq\b/g, "que");

    if (texto.includes("hola") || texto.includes("buenas")) {
      return "A su servicio, señor. ¿Qué necesita?";
    }

    if (texto.includes("cómo estás") || texto.includes("como estas")) {
      return "Todos mis sistemas funcionan correctamente, señor.";
    }

    if (texto.includes("quién eres") || texto.includes("quien eres")) {
      return "Soy GENIO 2.0, su asistente personal. Estoy aquí para ayudarle.";
    }

    if (texto.includes("qué puedes hacer") || texto.includes("que puedes hacer")) {
      return "Puedo ayudarle con sus tareas, organizar su agenda, resolver dudas y gestionar sus actividades. Mis capacidades irán aumentando.";
    }

    if (texto.includes("qué hora es") || texto.includes("que hora es")) {
      return "Son las " + new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit"
      }) + ", señor.";
    }

    if (texto.includes("qué día es") || texto.includes("que dia es") || texto.includes("fecha")) {
      return "Hoy es " + new Date().toLocaleDateString("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }) + ", señor.";
    }

    if (texto.includes("gracias")) {
      return "Siempre a su servicio, señor.";
    }

    if (texto.includes("adiós") || texto.includes("adios") || texto.includes("hasta luego")) {
      return "Hasta luego, señor. Estaré preparado cuando me necesite.";
    }

    if (texto.includes("qué tal") || texto.includes("que tal")) {
      return "Todo funciona correctamente por aquí, señor. ¿Cómo puedo ayudarle?";
    }

    if (texto.includes("buenas noches")) {
      return "Buenas noches, señor. Espero que haya tenido un buen día.";
    }

    return "He entendido su mensaje, señor, pero todavía estoy aprendiendo a responder a ese tipo de preguntas.";
  }
};

window.GENIO = GENIO;

