import { ChangeEvent, /*KeyboardEvent,*/ useEffect, useState } from 'react';
import { Container } from '../../../../components/Container/Container';

const useDebounce = (value: string, daley: number): string => {
  const [debounceValue, setDebounceValue] = useState<string>(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceValue(value);
    }, daley);

    return () => {
      clearTimeout(handler);
    };
  }, [value, daley]);
  return debounceValue;
};

interface IUseFetch<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function useFetch<T>(url: string): IUseFetch<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    async function fetchApi() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal });
        if (!response.ok) throw new Error('Ошибка сети');
        const data = await response.json();
        setData(data);
        setLoading(false);
      } catch (error: any) {
        if (error.name === 'AbortError' || controller.signal.aborted) {
          console.log('Прервано AbortController');
        } else {
          setError(error.message);
          setLoading(true);
        }
      }
    }

    fetchApi();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}

interface IUser {
  body: string;
  id: number;
  title: string;
}

// function Autocomplete() {
//   const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === 'ArrowUp') {
//       console.log('ArrowUp');
//     }
//     if (e.key === 'ArrowDown') {
//       console.log('ArrowDown');
//     }
//     if (e.key === 'Enter') {
//       console.log('Enter');
//     }
//   };
//   return (
//     <ul style={{ border: '1px solid #000' }}>
//       <li>1</li>
//       <li>2</li>
//       <li>3</li>
//     </ul>
//   );
// }

export function SearchComponent() {
  const [search, setSearch] = useState<string>('');
  const debouncedValue = useDebounce(search, 300);
  const { data, loading, error } = useFetch<IUser[]>(`https://jsonplaceholder.typicode.com/posts?q=${debouncedValue}`);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  return (
    <Container>
      <form>
        <label>Поиск</label>
        <input type="text" placeholder="Поиск" value={search} onChange={handleSearch} />
        <br />
        {/*<Autocomplete />*/}
      </form>
      {loading && <p>Загрузка</p>}
      {error && <p>Ошибка {error}</p>}
      <ul>
        {data &&
          !loading &&
          data.map((user: IUser) => {
            return (
              <li key={user.id}>
                <p>{user.title}</p>
                <p>{user.body}</p>
              </li>
            );
          })}
      </ul>
    </Container>
  );
}
