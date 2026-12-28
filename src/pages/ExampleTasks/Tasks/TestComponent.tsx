import React from 'react';

// type Role = 'admin' | 'user' | 'manager';
// interface User {
//   id: number;
//   name: string;
//   role: Role;
// }
//
// interface User2 {
//   id: number;
//   name: string;
//   age: number;
// }
//
// type TransactionType = Partial<'income' | 'expense'>;

export function TestComponent() {
  // Группировка объектов по роли (Классика live coding)
  // const users: User[] = [
  //   { id: 1, name: 'Alice', role: 'admin' },
  //   { id: 2, name: 'Bob', role: 'user' },
  //   { id: 3, name: 'Charlie', role: 'admin' },
  //   { id: 4, name: 'Dave', role: 'user' },
  //   { id: 5, name: 'Eve', role: 'manager' },
  // ];
  //
  // const users2: User2[] = [
  //   { id: 1, name: 'Alice', age: 25 },
  //   { id: 2, name: 'Bob', age: 30 },
  //   { id: 3, name: 'Charlie', age: 25 },
  //   { id: 4, name: 'Dave', age: 30 },
  //   { id: 5, name: 'Dave', age: 30 },
  //   { id: 6, name: 'Dave', age: 15 },
  // ];
  //
  // function groupByRole(users: User[]): Partial<Record<Role, string[]>> {
  //   const result: Partial<Record<Role, string[]>> = {}; // Создаем пустой объект
  //   for (const user of users) {
  //     const role = user.role;
  //     if (!result[role]) {
  //       result[role] = [];
  //     }
  //     result[role]?.push(user.name);
  //   }
  //   return result;
  // }

  // function countByAge(users: User2[]): Record<number, number> {
  //   const result: Record<number, number> = {};
  //   for (const user of users) {
  //     if (!result[user.age]) {
  //       result[user.age] = 0;
  //     }
  //     result[user.age]++;
  //   }
  //   return result;
  // }

  // function countByAge(users: User2[]): Record<number, number> {
  //   return users.reduce(
  //     (acc, user) => {
  //       if (!acc[user.age]) {
  //         acc[user.age] = 0;
  //       }
  //       acc[user.age]++;
  //       return acc;
  //     },
  //     {} as Record<number, number>,
  //   );
  // }

  // console.log(countByAge(users2));
  // countByAge(users2);
  // groupByRole(users);

  // const text = 'hello world hello typescript world';
  // function countWords(text: string): Record<string, number> {
  //   const result: Record<string, number> = {};
  //   const arrWords = text.split(' ');
  //   for (const word of arrWords) {
  //     if (!result[word]) {
  //       result[word] = 0;
  //     }
  //     result[word]++;
  //   }
  //   return result;
  // }
  // console.log(countWords(text));

  // const numbers = [1, 2, 2, 3, 4, 4, 5, 1, 6];
  // function unique(nums: number[]): number[] {
  //   return [...new Set(nums)];
  // }
  // console.log(unique(numbers));

  // const arr1 = [1, 2, 3, 4, 5];
  // const arr2 = [3, 4, 5, 6, 7, 8];
  // function intersection(arr1: number[], arr2: number[]): number[] {
  //   const set2: Set<number> = new Set(arr2);
  //   return arr1.filter(value => {
  //     return set2.has(value);
  //   });
  // }
  // console.log(intersection(arr1, arr2));

  // const words = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
  // function countWithMap(words: string[]): Map<string, number> {
  //   const map = new Map();
  //   for (const word of words) {
  //     const currentCount = map.get(word) || 0;
  //     map.set(word, currentCount + 1);
  //   }
  //   return map;
  // }
  // console.log(countWithMap(words));

  // const users = [
  //   { id: 1, name: 'Alice' },
  //   { id: 2, name: 'Bob' },
  //   { id: 3, name: 'Alice' },
  // ];
  // function groupByName(users: { id: number; name: string }[]): Map<string, number> {
  //   const map = new Map();
  //   for (const user of users) {
  //     const name = user.name;
  //     const currentCount = map.get(name) || 0;
  //     map.set(name, currentCount + 1);
  //   }
  //   return map;
  // }
  // console.log(groupByName(users));

  // const users: { id: number; name: string; age: number }[] = [
  //   { id: 1, name: 'Alice', age: 25 },
  //   { id: 2, name: 'Bob', age: 17 },
  //   { id: 3, name: 'Charlie', age: 30 },
  //   { id: 4, name: 'Dave', age: 16 },
  // ];
  // function getAdultNames(users: { id: number; name: string; age: number }[]): string[] {
  //   return users.filter(user => user.age >= 18).map(user => user.name);
  // }
  // console.log(getAdultNames(users));

  // const cart: { id: number; title: string; price: number; quantity: number }[] = [
  //   { id: 1, title: 'Смартфон', price: 50000, quantity: 1 },
  //   { id: 2, title: 'Чехол', price: 1500, quantity: 2 },
  //   { id: 3, title: 'Наушники', price: 8000, quantity: 1 },
  // ];
  // function getTotalPrice(cart: { id: number; title: string; price: number; quantity: number }[]): number {
  //   return cart.reduce((acc, good) => {
  //     acc += good.price * good.quantity;
  //     return acc;
  //   }, 0);
  // }
  // console.log(getTotalPrice(cart));
  // function getExpensiveTitles(
  //   cart: { id: number; title: string; price: number; quantity: number }[],
  //   minPrice: number,
  // ): string[] {
  //   return cart
  //     .filter(good => good.price > minPrice)
  //     .sort((a, b) => b.price - a.price)
  //     .map(good => good.title);
  // }
  // console.log(getExpensiveTitles(cart, 5000));

  // const transactions: { id: number; type: TransactionType; amount: number }[] = [
  //   { id: 1, type: 'income', amount: 1000 },
  //   { id: 2, type: 'expense', amount: 200 },
  //   { id: 3, type: 'income', amount: 500 },
  //   { id: 4, type: 'expense', amount: 300 },
  // ];
  // function getBalance(transactions: { id: number; type: TransactionType; amount: number }[]): number {
  //   return transactions.reduce((acc, transaction) => {
  //     switch (transaction.type) {
  //       case 'income': {
  //         acc += transaction.amount;
  //         break;
  //       }
  //       case 'expense': {
  //         acc -= transaction.amount;
  //         break;
  //       }
  //     }
  //     return acc;
  //   }, 0);
  // }
  // console.log(getBalance(transactions));

  // const obj = {
  //   a: '1',
  //   b: '2',
  //   c: '3',
  // };
  // function invert(obj: Record<string, string>): Record<string, string> {
  //   let res: Record<string, string> = {};
  //   for (const objKey in obj) {
  //     const value = obj[objKey];
  //     if (!(value in res)) {
  //       res[obj[objKey]] = objKey;
  //     }
  //   }
  //   return res;
  // }
  // console.log(invert(obj));
  // function invert2(obj: Record<string, string>): Record<string, string> {
  //   return Object.fromEntries(Object.entries(obj).map(([key, value]) => [value, key]));
  // }
  // console.log(invert2(obj));

  // const products = [
  //   { id: 1, title: 'Смартфон' },
  //   { id: 2, title: 'Ноутбук' },
  // ];
  // const prices = [
  //   { id: 1, price: 50000 },
  //   { id: 2, price: 80000 },
  // ];
  // function mergeProducts(
  //   products: { id: number; title: string }[],
  //   prices: { id: number; price: number }[],
  // ): { id: number; title: string; price: number }[] {
  //   return products.map(product => {
  //     const price = prices.find(p => p.id === product.id);
  //     if (!price) {
  //       return { ...product, price: 0 };
  //     }
  //     return { ...product, price: price.price };
  //   });
  // }
  // console.log(mergeProducts(products, prices));
  //
  // const orders = [
  //   {
  //     id: 1,
  //     items: [
  //       { name: 'Яблоко', qty: 2 },
  //       { name: 'Банан', qty: 3 },
  //     ],
  //   },
  //   {
  //     id: 2,
  //     items: [
  //       { name: 'Яблоко', qty: 1 },
  //       { name: 'Апельсин', qty: 5 },
  //     ],
  //   },
  //   { id: 3, items: [{ name: 'Банан', qty: 2 }] },
  // ];
  // function countTotalItems(orders: { id: number; items: { name: string; qty: number }[] }[]): Record<string, number> {
  //   return orders.reduce((acc: Record<string, number>, product) => {
  //     for (const itemProduct of product.items) {
  //       if (!(itemProduct.name in acc)) {
  //         acc[itemProduct.name] = 0;
  //       }
  //       acc[itemProduct.name] += itemProduct.qty;
  //     }
  //     return acc;
  //   }, {});
  // }
  // console.log(countTotalItems(orders));

  // let salaries = {
  //   John: 100,
  //   Pete: 300,
  //   Mary: 250,
  // };
  // function sumSalaries(salaries: Record<string, number>): number {
  //   return Object.values(salaries).reduce((acc, val) => acc + val, 0);
  // }
  // console.log(sumSalaries(salaries));

  // const original = {
  //   name: 'Ihor',
  //   address: { city: 'Berlin', zip: '10115' },
  //   tags: ['frontend', 'react'],
  // };
  //
  // const copy = { ...original };
  // copy.address.city = 'Munich';
  // copy.tags.push('typescript');
  //
  // console.log(original.address.city); // ?
  // console.log(original.tags); // ?

  // const products = [
  //   { id: 1, title: 'Phone', category: 'electronics' },
  //   { id: 2, title: 'Shirt', category: 'clothes' },
  //   { id: 3, title: 'Laptop', category: 'electronics' },
  //   { id: 4, title: 'Jeans', category: 'clothes' },
  // ];
  // // Группировка по полю из объекта
  // function groupBy(arr: Product[], key: keyof Product): Record<string, Product[]> {
  //   return arr.reduce<Record<string | number, Product[]>>((acc, product) => {
  //     const k = product[key];
  //     if (!(k in acc)) acc[k] = [];
  //     acc[k].push(product);
  //     return acc;
  //   }, {});
  // }

  // console.log(groupBy(products, 'category'));
  // const obj = { a: '1', b: '2', c: '3' };
  // function invert(obj: Record<string, string>): Record<string, string> {
  //   return Object.fromEntries(Object.entries(obj).map(([a, b]) => [b, a]));
  // }
  // console.log(invert(obj));
  // { '1': 'a', '2': 'b', '3': 'c' }

  // const obj = { a: 1, b: 2, c: 3 };
  // function pick(obj: Record<string, number>, arrKeys: string[]): Record<string, number> {
  //   let res: Record<string, number> = {};
  //   for (const resKey in obj) {
  //     if (arrKeys.includes(resKey)) {
  //       res[resKey] = obj[resKey];
  //     }
  //   }
  //   return res;
  // }
  // function omit(obj: Record<string, number>, arrKeys: string[]): Record<string, number> {
  //   let res: Record<string, number> = {};
  //   for (const resKey in obj) {
  //     if (!arrKeys.includes(resKey)) {
  //       res[resKey] = obj[resKey];
  //     }
  //   }
  //   return res;
  // }
  // console.log(pick(obj, ['a', 'c'])); // { a: 1, c: 3 }
  // console.log(omit(obj, ['b'])); // { a: 1, c: 3 }
  //
  // function countBy(arrString: string[]): Record<string, number> {
  //   return arrString.reduce<Record<string, number>>((acc, str) => {
  //     // if (!(str in acc)) {
  //     //   acc[str] = 0;
  //     // }
  //     // acc[str] += 1;
  //     acc[str] = (acc[str] ?? 0) + 1;
  //     return acc;
  //   }, {});
  // }
  // console.log(countBy(['a', 'b', 'a', 'c', 'b', 'a'])); // { a: 3, b: 2, c: 1 }

  return <div>1</div>;
}
// type Product = { id: number; title: string; category: string };
