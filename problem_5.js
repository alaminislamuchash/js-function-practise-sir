/* -30 থেকে 30 পর্যন্ত সব সংখ্যা Positive/Negative/Zero লিখো */
function problem(num) {
  const arr = [];
  for (let number of num) {
    if (number > 0) {
      arr.push("positive");
    } else if (number < 0) {
      arr.push("Negetive");
    } else if (number === 0) {
      arr.push("zero");
    }
  }
  return arr;
}
const array = [
  -30, -29, -28, -27, -26, -25, -24, -23, -22, -21, -20, -19, -18, -17, -16,
  -15, -14, -13, -12, -11, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 30,
];
const result = problem(array);
console.log(result);
