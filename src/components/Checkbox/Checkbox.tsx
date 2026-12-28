import React from 'react';

interface ICheckbox {
  checked: boolean;
  id: string;
  onChange: () => void;
}

export const Checkbox = ({ checked, onChange, id, ...rest }: ICheckbox) => {
  return (
    <>
      <input type="checkbox" id={id} checked={checked} {...rest} onChange={onChange} />
    </>
  );
};
