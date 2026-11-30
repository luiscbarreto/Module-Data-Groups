function dedupe(array) {
  let newArray = [];
  for (const item of array) {
    if (!newArray.includes(item)) {
      newArray.push(item);
    }
  }
  return newArray;
}

/*const nums = [1, 2, 3, 4, 2, 3, 5, 6];
const words = ["luis", "ana", "maria", "luis", "delfina", "luis", "maria"];
const emptyArr = [];
console.log(dedupe(nums));*/

/*for some reason I still don't understand, when I run 'npm test --implement', every test comes back in green (pass) 
even when the function is empty, that's why I'm declaring these vars and logging them into the console; can't trust the test*/
