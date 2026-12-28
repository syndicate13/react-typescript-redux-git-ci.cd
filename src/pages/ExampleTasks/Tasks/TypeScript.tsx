import React from 'react';

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   password: string;
//   avatar?: string;
//   role: 'admin' | 'user';
// }

// type UserPreview = Omit<User, 'email' | 'password'>;
// type UserCredentials = Pick<User, 'email' | 'password'>;
// const role: User['role'] = 'admin';

export function TypeScript() {
  return <div>1</div>;
}

// const mapper = <T, U>(arr: T[], cb: (item: T) => U): U[] => {
//   return arr.map(cb);
// };
//
// const newArr = mapper([1, 2, 3], x => String(x)); // ['1', '2', '3']
// const otherArr = mapper(['1', '2', '3'], x => Number(x)); //[1,2,3]
// const yetAnotherArr = mapper([{ a: 1 }, { a: 2 }], x => x.a); //[1,2]
//
// console.log('1', newArr);
// console.log('2', otherArr);
// console.log('3', yetAnotherArr);
