/* একটি লিস্ট থেকে সব Positive সংখ্যা বের করো।
 */
function problem(arr) {
  const array = [];
  for (let value of arr) {
    if (value > 0) {
      array.push("positive");
    }
  }
  return array;
}
const list = [1, 2, 3, 4, 5, 6, 7, 8, 9, -1, -2, -3];
const result = problem(list);
console.log(result);
