// 1. Реализовать функцию getMoney для банкомата, выдающего купюры.
// На вход - сумма, на выходе объект с количеством купюр по каждому номиналу.
// При этом банкомат должен выдать минимальное количество банкнот.
// Доступные номиналы: 50, 100, 500, 1000, 5000 р

// Пример: getMoney(6200) // return {5000: 1, 1000: 1, 500: 0, 100: 2, 50: 0}

export function getMoney(amount: number) {
  const banknotes = [5000, 1000, 500, 100, 50];
  const result = {};
  let rest = amount;
  banknotes.forEach((banknote: number) => {
    if (rest >= banknote) {
      // @ts-ignore
      result[banknote] = Math.floor(rest / banknote);
      rest = rest % banknote;
    }
  });
  return result;
}
