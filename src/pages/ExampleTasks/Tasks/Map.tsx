import React from 'react';
// Задачи на Map

export function Map() {
  // Массив уникальных значений без Map
  // function getUnique(arr: number[]): number[] {
  //   return arr.filter((value, index, self) => {
  //     return self.indexOf(value) === index;
  //   });
  // }

  // Работа с Map
  // Массив уникальных значений (Map)
  // function getUnique(arr: number[]): number[] {
  //   const seen = new Map<number, boolean>();
  //   const arrNew: number[] = [];
  //   for (const value of arr) {
  //     if (!seen.has(value)) {
  //       seen.set(value, true);
  //       arrNew.push(value);
  //     }
  //   }
  //   return arrNew;
  // }
  // console.log(getUnique([1, 18, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]
  // console.log(getUnique([7, 7, 7, 7])); // [7]
  // console.log(getUnique([1, 3, 5])); // [1, 3, 5]
  // console.log(getUnique([])); // []

  // Количество повторений (Map)
  // function charFrequency(str: string): Map<string, number> {
  //   const seen = new Map<string, number>();
  //
  //   for (const char of str) {
  //     seen.set(char, (seen.get(char) ?? 0) + 1);
  //   }
  //   return seen;
  // }
  // console.log(charFrequency('hello'));
  // console.log(charFrequency('aabbbcc'));
  // console.log(charFrequency(''));

  // Группировка по длине строки (Map)
  // function groupByLength(words: string[]): Map<number, string[]> {
  //   const wordMap = new Map<number, string[]>();
  //   for (const word of words) {
  //     const existing = wordMap.get(word.length) ?? [];
  //     wordMap.set(word.length, [...existing, word]);
  //   }
  //   return wordMap;
  // }
  // console.log(groupByLength(['apple', 'cat', 'banana', 'dog', 'cherry']));
  // console.log(groupByLength(['hi', 'hello', 'hi', 'world']));
  // console.log(groupByLength([]));

  // «Обратный индекс» (Map)
  // function invertMap(inputMap: Map<string, number>): Map<number, string[]> {
  //   const inverted = new Map<number, string[]>();
  //   inputMap.forEach((value, key) => {
  //     const existing = inverted.get(value) ?? [];
  //     return inverted.set(value, [...existing, key]);
  //   });
  //   return inverted;
  // }
  //
  // // или
  // // function invertMap(map: Map<string, number>): Map<number, string[]> {
  // //   const result = new Map<number, string[]>();
  // //
  // //   for (const [key, value] of map) {
  // //     const existing = result.get(value) ?? [];
  // //     result.set(value, [...existing, key]);
  // //   }
  // //
  // //   return result;
  // // }
  //
  // const input = new Map<string, number>([
  //   ['apple', 1],
  //   ['banana', 2],
  //   ['cherry', 1],
  //   ['date', 3],
  // ]);
  //
  // console.log(invertMap(input));
  // const input2 = new Map<string, number>([
  //   ['x', 10],
  //   ['y', 10],
  //   ['z', 10],
  // ]);
  //
  // console.log(invertMap(input2));
  // Map(1) { 10 => ['x', 'y', 'z'] }

  // «Слияние двух Map» (Map)
  // function mergeMaps(mapA: Map<string, number>, mapB: Map<string, number>): Map<string, number> {
  //   const unionMap = new Map<string, number>(mapA);
  //   mapB.forEach((value, key) => {
  //     if (!unionMap.has(key)) {
  //       unionMap.set(key, value);
  //     } else {
  //       const totalValue = unionMap.get(key) ?? 0;
  //       unionMap.set(key, value + totalValue);
  //     }
  //   });
  //   return unionMap;
  // }
  //
  // const mapA = new Map<string, number>([
  //   ['apple', 1],
  //   ['banana', 2],
  //   ['cherry', 3],
  // ]);
  //
  // const mapB = new Map<string, number>([
  //   ['banana', 5],
  //   ['cherry', 1],
  //   ['date', 4],
  // ]);
  //
  // console.log(mergeMaps(mapA, mapB));
  // // Map(4) {
  // //   'apple' => 1,
  // //   'banana' => 7,  (2 + 5)
  // //   'cherry' => 4,  (3 + 1)
  // //   'date' => 4
  // // }
  //
  // console.log(mergeMaps(new Map([['x', 10]]), new Map([['y', 20]])));
  // // Map(2) { 'x' => 10, 'y' => 20 }
  // console.log(mergeMaps(new Map(), new Map([['a', 1]])));
  // // Map(1) { 'a' => 1 }

  // «Разница двух Map» (Map)
  // function differenceMaps(mapA: Map<string, number>, mapB: Map<string, number>): Map<string, number> {
  //   const resultMap = new Map<string, number>(mapA);
  //   mapB.forEach((_, key) => {
  //     resultMap.delete(key);
  //   });
  //   return resultMap;
  // }

  // const mapA = new Map<string, number>([
  //   ['apple', 1],
  //   ['banana', 2],
  //   ['cherry', 3],
  //   ['date', 4],
  // ]);

  // const mapB = new Map<string, number>([
  //   ['banana', 100],
  //   ['cherry', 200],
  //   ['fig', 300],
  // ]);

  // console.log(differenceMaps(mapA, mapB));
  // Map(2) {
  //   'apple' => 1,
  //   'date' => 4
  // }
  // 'banana' и 'cherry' есть в mapB — исключаются
  // 'fig' есть в mapB, но не в mapA — игнорируется

  // console.log(
  //   differenceMaps(
  //     new Map([
  //       ['x', 1],
  //       ['y', 2],
  //     ]),
  //     new Map([['z', 3]]),
  //   ),
  // );
  // Map(2) { 'x' => 1, 'y' => 2 } (ни один ключ не совпал)

  // console.log(
  //   differenceMaps(
  //     new Map([
  //       ['a', 1],
  //       ['b', 2],
  //     ]),
  //     new Map([
  //       ['a', 100],
  //       ['b', 200],
  //     ]),
  //   ),
  // );
  // Map(0) {} (все ключи mapA есть в mapB)

  // console.log(differenceMaps(new Map(), new Map([['a', 1]])));
  // Map(0) {}

  // function filterMapByValue(map: Map<string, number>, minValue: number): Map<string, number> {
  //   const filteredMap = new Map<string, number>(map);
  //   filteredMap.forEach((value, key) => {
  //     if (value < minValue) {
  //       filteredMap.delete(key);
  //     }
  //   });
  //   return filteredMap;
  // }
  //
  // const scores = new Map<string, number>([
  //   ['Alice', 95],
  //   ['Bob', 87],
  //   ['Charlie', 62],
  //   ['Diana', 78],
  //   ['Eve', 45],
  // ]);

  // console.log(filterMapByValue(scores, 80));
  // Map(2) {
  //   'Alice' => 95,
  //   'Bob' => 87
  // }

  // console.log(filterMapByValue(scores, 100));
  // Map(0) {}

  // console.log(filterMapByValue(scores, 0));
  // Map(5) { ... } (все элементы)

  // console.log(filterMapByValue(new Map(), 10));
  // Map(0) {}

  return <div></div>;
}
