export const PHONE = "+34624035670";
export const PHONE_DISPLAY = "+34 624 035 670";
export const WA_NUMBER = "34624035670";
export const ADDRESS = "C. Alejandrina Moran, 15, Latina, 28047 Madrid";

export const waLink = (msg = "Hola Sergio, me gustaría solicitar un presupuesto para una reforma.") =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export const telLink = `tel:${PHONE}`;
