import React from 'react';

export function Set() {
  // Уровень 1: «Уникальные числа» (Set)
  // function uniqueNumbers(arr: number[]): Set<number> {
  //   const uniqueSet = new Set<number>();
  //   for (const number of arr) {
  //     uniqueSet.add(number);
  //   }
  //   return uniqueSet;
  // }

  // console.log(uniqueNumbers([1, 2, 2, 3, 4, 4, 5]));
  // Set(5) { 1, 2, 3, 4, 5 }

  // console.log(uniqueNumbers([7, 7, 7]));
  // Set(1) { 7 }

  // console.log(uniqueNumbers([]));
  // Set(0) {}

  // Уровень 2: «Объединение двух Set» (Set)
  // function unionSets(setA: Set<number>, setB: Set<number>): Set<number> {
  //   const unionSet = new Set<number>();
  //   setA.forEach(value => {
  //     unionSet.add(value);
  //   });
  //   setB.forEach(value => {
  //     unionSet.add(value);
  //   });
  //   return unionSet;
  // }

  // const setA = new Set<number>([1, 2, 3]);
  // const setB = new Set<number>([3, 4, 5]);

  // console.log(unionSets(setA, setB));
  // Set(5) { 1, 2, 3, 4, 5 }

  // console.log(unionSets(new Set([1, 1, 2]), new Set([2, 3, 3])));
  // Set(3) { 1, 2, 3 }

  // console.log(unionSets(new Set(), new Set([1, 2])));
  // Set(2) { 1, 2 }

  // console.log(unionSets(new Set(), new Set()));
  // Set(0) {}

  // Уровень 3: «Пересечение двух Set» (Set)
  // function intersectSets(setA: Set<number>, setB: Set<number>): Set<number> {
  //   const repearsInSets = new Set<number>();
  //   setA.forEach(value => {
  //     if (setB.has(value)) {
  //       repearsInSets.add(value);
  //     }
  //   });
  //   return repearsInSets;
  // }
  //
  // const setA = new Set<number>([1, 2, 3, 4]);
  // const setB = new Set<number>([3, 4, 5, 6]);

  // console.log(intersectSets(setA, setB));
  // Set(2) { 3, 4 }

  // console.log(intersectSets(new Set([1, 2, 3]), new Set([4, 5, 6])));
  // Set(0) {}

  // console.log(intersectSets(new Set([1, 2, 3]), new Set([1, 2, 3])));
  // Set(3) { 1, 2, 3 }

  // console.log(intersectSets(new Set(), new Set([1, 2])));
  // Set(0) {}

  // Уровень 4: «Разность двух Set» (Set)
  // function differenceSets(setA: Set<number>, setB: Set<number>): Set<number> {
  //   const result = new Set<number>();
  //   setA.forEach(value => {
  //     if (!setB.has(value)) {
  //       result.add(value);
  //     }
  //   });
  //   return result;
  // }

  // const setA = new Set<number>([1, 2, 3, 4]);
  // const setB = new Set<number>([3, 4, 5, 6]);

  // console.log(differenceSets(setA, setB));
  // Set(2) { 1, 2 }

  // console.log(differenceSets(setB, setA));
  // Set(2) { 5, 6 }

  // console.log(differenceSets(new Set([1, 2, 3]), new Set([1, 2, 3])));
  // Set(0) {}

  // console.log(differenceSets(new Set([1, 2]), new Set()));
  // Set(2) { 1, 2 }

  // console.log(differenceSets(new Set(), new Set([1, 2])));
  // Set(0) {}

  // Уровень 5: «Проверка подмножества» (Set)
  // function isSubset(setA: Set<number>, setB: Set<number>): boolean {
  //   let result = true;
  //   setA.forEach(value => {
  //     if (!setB.has(value)) {
  //       result = false;
  //     }
  //   });
  //   return result;
  // }

  // const setA = new Set<number>([1, 2]);
  // const setB = new Set<number>([1, 2, 3, 4]);

  // console.log(isSubset(setA, setB));
  // true

  // console.log(isSubset(setB, setA));
  // false (не все элементы setB есть в setA)

  // console.log(isSubset(new Set([1, 2]), new Set([1, 2])));
  // true

  // console.log(isSubset(new Set(), new Set([1, 2, 3])));
  // true (пустое множество — подмножество)

  // console.log(isSubset(new Set([1, 2]), new Set()));
  // false (1 и 2 нет в пустом множестве)

  // console.log(isSubset(new Set([1, 2, 5]), new Set([1, 2, 3, 4])));
  // false (5 отсутствует в setB)
  return <div></div>;
}
