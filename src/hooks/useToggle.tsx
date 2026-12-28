import { useCallback, useState } from 'react';

type TUseToggle = [boolean, () => void];

export function useToggle(initialValue: boolean = false): TUseToggle {
  const [state, setState] = useState<boolean>(initialValue);
  const toggle = useCallback(() => {
    setState(prevState => !prevState);
  }, []);
  return [state, toggle];
}

// Использование
// const [toggle, isOpen] = useToggle(false);
