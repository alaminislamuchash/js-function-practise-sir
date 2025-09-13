function compare(num) {
  let value = [];
  for (let number of num) {
    if (number === 0) {
      value.push("zero");
    } else if (number > 0) {
      value.push("Positive");
    } else if (number < 0) {
      value.push("negative");
    }
  }
  return value;
}
const array = [-100, 50, 0];
const result = compare(array);
console.log(result);
