const GENIO = {
  nombre: "GENIO",

  responder(mensaje) {
    const texto = mensaje.toLowerCase().trim();

    if (texto.includes("hola")) {
      return "Buenos días, señor. ¿En qué puedo ayudarle?";
    }

    if (texto.includes("cómo estás")) {
      return "Todos mis sistemas funcionan correctamente, señor.";
    }

    if (texto.includes("quién eres")) {
      return "Soy GENIO, su asistente personal.";
    }

    if (texto.includes("gracias")) {
      return "Siempre a su servicio, señor.";
    }

    return "He recibido su mensaje, señor. Estoy preparado para ayudarle.";
  }
};

window.GENIO = GENIO;
