export function promiseAll(promises: []) {
  let results: number[] = [];
  let counter = 0;
  return new Promise((resolve, reject) => {
    promises.forEach((promise: any, index: number) => {
      promise
        .then((result: number) => {
          results[index] = result;
          counter++;
          if (counter === promises.length) {
            resolve(results);
          }
        })
        .catch((err: string) => {
          reject(err);
        });
    });
  });
}
// Написать свою имплементацию Promise.all
// можно использовать все кроме самого promiseAll
// const promiseArray = [
//   new Promise((resolve) => resolve(1)),
//   new Promise((resolve) => resolve(2))
// ];
//
// // implement promiseAll here
// function promiseAll(promises) {}
//
// // expected output: [1, 2]
// promiseAll(promiseArray).then((result) => {
//   console.log(result);
// });

// const promiseArray = [
//   new Promise((resolve) => resolve(1)),
//   new Promise((resolve) => resolve(2)),
// ];
//
// console.log(Promise.all(promiseArray));

// console.log(getMoney(6260));
// console.log(promiseAll(promiseArray));
