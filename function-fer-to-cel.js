/* Farenhight bto celsius */
function farenhight_celsius(c) {
  const farenhight = c * (9 / 5) + 32;
  return farenhight;
}
const celsius = 37;
const value = farenhight_celsius(celsius);
console.log(value);
