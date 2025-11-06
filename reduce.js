//find sum of elements in the array
//

// const nums = [1, 2, 3, 4, 5];

// const sum = nums.reduce((accumulator, currVal) => {
//   return accumulator + currVal;
// }, 1);

// console.log(sum);

// find a max element in an array

// const nums = [1, 5, 34, 99, 2];

// const maxValue = nums.reduce((accu, currVal) => {
//   return currVal > accu ? currVal : accu;
// }, nums[0]);

// console.log(maxValue);

// given a list of fruits , count the number of occurences

// const fruits = ["apple", "banana", "apple", "orange", "banana"];

// const count = fruits.reduce((acc, fruit) => {
//   if (acc[fruit]) {
//     acc[fruit] += 1;
//   }
//   acc[fruit] = 1;
//   return acc;
// }, {});
// console.log(count);

// 1. Count occurrences of numbers

// const numbers = [1, 2, 2, 3, 1, 4, 2];

// const count = numbers.reduce((acc, number) => {
//   if (acc[number]) {
//     acc[number] += 1;
//   }
//   acc[number] = 1;
//   return acc;
// }, {});

// console.log(count);
