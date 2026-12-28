import { useCallback, useEffect, useRef, useState } from 'react';

interface IUseFetch<T> {
  data: T | null;
  loading: boolean;
  isRefetching: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFetch<T>(url: string): IUseFetch<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isRefetching, setIsRefetching] = useState<boolean>(false);
  const isFirstLoad = useRef(true);

  const controllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(async () => {
    controllerRef.current?.abort(); // Отмена предыдущего запроса
    const controller = new AbortController();
    const signal = controller.signal;
    controllerRef.current = controller;

    if (isFirstLoad.current) {
      setLoading(true);
    } else {
      setIsRefetching(true);
    }

    setError(null);
    try {
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error('Ошибка сети'); // Проверка статуса!
      const data = await response.json();
      setData(data);
    } catch (error: any) {
      if (error.name === 'AbortError' || controller.signal.aborted) {
        console.log('Request was aborted');
      } else {
        setError(error.message);
      }
    } finally {
      setLoading(false);
      setIsRefetching(false);
      isFirstLoad.current = false;
    }
  }, [url]);

  useEffect(() => {
    fetchData();
    return () => {
      controllerRef.current?.abort();
    };
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData, isRefetching };
}
