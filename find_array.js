const arr = [];

for (i = -30; i < 30; i++) {
  arr.push(i);
}

console.log(arr);

function findnumber(number) {
  let num = [];
  for (let value of number) {
    if (value < 0) {
      num.push(value + " Negative Num");
    } else if (value > 0) {
      num.push(value + " Positive Num");
    } else {
      num.push(value + " 0 Num");
    }
  }
  return num;
}
const array = findnumber(arr);
console.log(array);
