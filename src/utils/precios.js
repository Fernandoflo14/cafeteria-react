export function precioPorTamano(base, size) {
  let mult = 1.0;
  switch (size) {
    case "S":
      mult = 1.0;
      break;
    case "M":
      mult = 1.2;
      break;
    case "L":
      mult = 1.4;
      break;
    case "XL":
      mult = 1.6;
      break;
    default:
      mult = 1.0;
  }
  return Math.round(base * mult * 100) / 100;
}
export function esHappyHour(date) {
  const h = date.getHours();
  return h >= 16 && h < 18; // 16:00–17:59
}
