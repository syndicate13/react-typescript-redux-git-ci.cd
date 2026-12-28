import React from 'react';

export function Promises() {
  // 1: «Задержка» (Promise)
  // function delay(ms: number): Promise<void> {
  //   return new Promise(resolve => setTimeout(resolve, ms));
  // }
  // console.log(delay(2000));

  // 2: «Асинхронное удвоение» (Promise)
  // function doubleAsync(num: unknown): Promise<number> {
  //   return new Promise<number>((resolve, reject) => {
  //     if (typeof num === 'number') {
  //       setTimeout(() => {
  //         resolve(num * 2);
  //       }, 1000);
  //     } else {
  //       reject(new TypeError('Аргумент должен быть числом'));
  //     }
  //   });
  // }
  // doubleAsync('2')
  //   .then(result => {
  //     console.log(result);
  //   })
  //   .catch(error => {
  //     console.log(error.message);
  //   });

  // 3: «Цепочка промисов» (Promise)
  // async function processNumber(num: number): Promise<number> {
  //   const doubled = await doubleAsync(num);
  //   const added = doubled + 5;
  //   return doubleAsync(added);
  // }
  // processNumber(3).then(result => {
  //   console.log(result);
  // });

  // 4: «Promise.all» (Promise)
  //const numbers: number[] = [1, 2, 3];
  // function processMultiple(numbers: number[]): Promise<number[]> {
  //   return Promise.all(numbers.map(number => doubleAsync(number).then(r => r + 3)));
  // }
  // processMultiple(numbers).then(result => {
  //   console.log(result);
  // });

  // 5: «Promise.race» (Promise)
  // function raceWithTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  //   const timeoutPromise = new Promise<never>((_, reject) =>
  //     setTimeout(() => reject(new Error('Timeout reject')), timeoutMs),
  //   );
  //   return Promise.race([promise, timeoutPromise]);
  // }
  // raceWithTimeout(processNumber(3), 2010).then(res => console.log(res));

  // 6: «Преобразование результата Promise» (Generics + Promise)
  // function toString(num: number): string {
  //   return num.toString();
  // }
  // function mapPromise<T, U>(promise: Promise<T>, fn: (value: T) => U): Promise<U> {
  //   return promise.then(fn);
  // }
  //mapPromise(processNumber(3), toString).then(r => console.log(r));

  // 7: «Цепочка преобразований с задержкой» (Promise + Generics)
  // function delay(ms: number): Promise<void> {
  //   return new Promise(resolve => setTimeout(resolve, ms));
  // }
  // function chainDelayed<T, U>(promise: Promise<T>, fn: (value: T) => Promise<U>, delayMs: number): Promise<U> {
  //   return promise.then(value => delay(delayMs).then(() => value)).then(value => fn(value));
  // }
  // chainDelayed(processNumber(3), num => Promise.resolve(num + 10), 1000).then(result => console.log(result)); // 22 + 10 = 32

  // 8: «Автоповтор при ошибке» (Promise + Generics)
  // Нестабильная функция (успех с вероятностью 30%)
  // let attempt = 0;
  // const unstableRequest = () => {
  //   attempt++;
  //   console.log(`Попытка ${attempt}`);
  //   return attempt === 3 ? Promise.resolve('Успех!') : Promise.reject(new Error('Ошибка'));
  // };
  // function retry<T>(fn: () => Promise<T>, maxAttempts: number): Promise<T> {
  //   return fn().catch(error => {
  //     if (maxAttempts <= 1) {
  //       throw new Error('Сервер не отвечает');
  //     }
  //     return retry(fn, maxAttempts - 1);
  //   });
  // }

  // retry(unstableRequest, 5).then(console.log);

  // 9: «Трансформация с повтором» (Promise + Generics)
  // API запрос
  // const fetchUser = () => Promise.resolve({ id: 1, name: 'Alice' });

  // Постобработка (например, загрузка аватара)
  // const loadAvatar = (user: { id: number }) =>
  //   fetch(`/images/avatar_${user.id}.jpg`).then(response => {
  //     if (!response.ok) {
  //       throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  //     }
  //     // return response.json();
  //     return response.blob();
  //     // return Promise.resolve(`/images/avatar/avatar_${user.id}.jpg`);
  //   });

  // function retryWithTransform<T, U>(
  //   fn: () => Promise<T>,
  //   transform: (value: T) => Promise<U>,
  //   maxAttempts: number,
  // ): Promise<U> {
  //   return fn()
  //     .then(value => {
  //       return transform(value);
  //     })
  //     .catch(error => {
  //       if (maxAttempts <= 1) {
  //         throw error;
  //       }
  //       return retryWithTransform(fn, transform, maxAttempts - 1);
  //     });
  // }

  // Если любая операция упадёт — повторить всё до 3 раз
  // retryWithTransform(fetchUser, loadAvatar, 2)
  //   .then(avatar => console.log('Аватар:', avatar))
  //   .catch(err => console.log('Всё упало:', err.message));

  // 6 (простая): «Задержка с преобразованием»

  // function delayedSquare(num: number, delayMs: number): Promise<number> {
  //   return new Promise(resolve =>
  //     setTimeout(() => {
  //       resolve(num * num);
  //     }, delayMs),
  //   );
  // }

  //delayedSquare(5, 1000).then(value => console.log(value));

  // 7: «Имитация запроса пользователя»
  // function fetchUserMock(shouldFail: boolean): Promise<{ id: number; name: string }> {
  //   const res = new Promise<{ id: number; name: string }>((resolve, reject) => {
  //     if (!shouldFail) {
  //       setTimeout(() => resolve({ id: 1, name: 'Alice' }), 1000);
  //     } else {
  //       setTimeout(() => reject(new Error('Сервер не отвечает')), 1000);
  //     }
  //   });
  //   return res;
  // }

  // fetchUserMock(true)
  //   .then(r => console.log(r))
  //   .catch(err => console.log(err.message));

  // 8: «Цепочка моковых запросов»
  // function fetchAvatarMock(userId: number): Promise<string> {
  //   return new Promise((resolve, reject) => {
  //     setTimeout(() => {
  //       if (userId === 1) {
  //         resolve(`/avatars/user_${userId}.jpg`);
  //       } else {
  //         reject(new Error('Аватар не найден'));
  //       }
  //     }, 500);
  //   });
  // }
  // function fetchUserWithAvatar(shouldFail: boolean): Promise<{ id: number; name: string; avatarUrl: string }> {
  //   return fetchUserMock(shouldFail).then(user => {
  //     return fetchAvatarMock(user.id).then(avatarUrl => {
  //       return {
  //         id: user.id,
  //         name: user.name,
  //         avatarUrl: avatarUrl,
  //       };
  //     });
  //   });
  // }

  // fetchUserWithAvatar(false).then(console.log).catch(console.error);

  // 9: «Параллельные запросы»
  // function fetchTwoUsers(): Promise<{ id: number; name: string }[]> {
  //   return Promise.all([fetchUserMock(false), fetchUserMock(false)]);
  // }

  // fetchTwoUsers().then(r => console.log(r));

  //  10: «Пользователь с аватаром» (последняя на сегодня)
  // : Promise<{ id: number; name: string; avatarUrl: unknown }>
  // function fetchUserWithAvatarParallel(shouldFail: boolean): Promise<{ id: number; name: string; avatarUrl: string }> {
  //   return fetchUserMock(shouldFail).then(user => {
  //     return fetchAvatarMock(user.id).then(avatarUrl => {
  //       return {
  //         id: user.id,
  //         name: user.name,
  //         avatarUrl: avatarUrl,
  //       };
  //     });
  //   });
  // }

  // fetchUserWithAvatarParallel(false)
  //   .then(user => console.log(user))
  //   .catch(error => console.log(error));

  return <div></div>;
}
