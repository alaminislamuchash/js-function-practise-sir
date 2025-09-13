function negative_number(num) {
  let value = [];
  for (const mynumber of num) {
    if (mynumber > 0) {
      value.push(mynumber);
    }
  }
  return value;
}
const number = [1, 2, 3, 4, 5, -1, -2, -3, -4, -5, -6, -7, -8, -9];
const result = negative_number(number);
console.log(result);
