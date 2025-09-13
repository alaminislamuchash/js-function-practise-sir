/* 20 সংখ্যা Positive/Negative/Zero চেক করো। */
function checknumber(numbers) {
  const array = [];
  for (let shonkha of numbers) {
    if (shonkha > 0) {
      array.push("positive");
    } else if (shonkha < 0) {
      array.push("Negative");
    } else if (shonkha === 0) {
      array.push("zero");
    }
  }
  return array;
}
const numbersList = [20];
const result = checknumber(numbersList);
console.log(result);
