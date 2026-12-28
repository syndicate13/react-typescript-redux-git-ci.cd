import React, { useEffect, useState } from 'react';

import data from '../../data/data.json';

import { Search } from '../Search/Search';
import { useDebounce } from '../../hooks/useDebounce';

interface IObject {
  id: number;
  name: string;
  child: IObject[];
}

function getData(): Promise<IObject[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(data);
    }, 2000);
  });
}

function recursiveMap(array: IObject[]) {
  return (
    <ul>
      {array.map(item => {
        return item.child.length ? (
          <li key={item.id}>
            {item.name} - {item.id}
            {recursiveMap(item.child)}
          </li>
        ) : (
          <li key={item.id}>
            {item.name} - {item.id}
          </li>
        );
      })}
    </ul>
  );
}

function recursiveSearch(items: IObject[], term: string): IObject[] {
  const result: IObject[] = [];
  for (const item of items) {
    let isMatchItself = false;
    if (item.name.toLowerCase().includes(term.toLowerCase())) {
      isMatchItself = true;
    }
    const child = recursiveSearch(item.child, term);
    if (isMatchItself || child.length > 0) {
      result.push({
        ...item,
        child,
      });
    }
  }
  return result;
}

export function List() {
  const [info, setInfo] = useState<IObject[]>([]);
  const [search, setSearch] = useState<string>('');
  useEffect(() => {
    getData().then(data => {
      setInfo(data);
    });
  }, []);

  function handleSearch(e: any) {
    setSearch(e.target.value);
  }

  const searchDebounce = useDebounce(search, 300);

  const results = recursiveSearch(info, searchDebounce);
  // console.log(JSON.stringify(results, null, 2));

  return (
    <>
      <h2>1. Рерукрсивный поиск, рекурсивный Map() с дебаунсом</h2>
      <Search value={search} type="text" placeholder="Поиск" onChange={handleSearch} />
      {recursiveMap(results)}
    </>
  );
}

/**
 * 1) Типизировать данные из файла data/data.json
 * 2) Написать функцию, которая вернёт промис,
 * который зарезолвится через 2 секунды с данными из data/data.json
 * 3) Вывести на интерфейс названия полученных элементов в виде дерева
 * (у каждого следующего уровня должен быть бОльший отступ слева)

 Название один
 Второе название
    Винни-Пух
    Крокодил Гена
       Я уже устал придумывать названия
       Последнее название
    Чат GPT
 Название третьего объекта
 Объектов уже четыре
   Выходной
   Раскалённая лава
 Пяточок

 * 4) Реализовать поиск по дереву
 * (если дочерний элемент удовлетворяет условиям поиска, то должен отобразиться он и все его родители)
 * 5) Добавить в поиск функцию debounce
 */
