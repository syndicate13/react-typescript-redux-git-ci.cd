import { ChangeEvent, FormEvent } from 'react';
import { Container } from '../../../../components/Container/Container';
import { Input } from '../../../../components/Input/Input';
import { useState } from 'react';
import { TextArea } from '../../../../components/TextArea/TextArea';
import { Button } from '../../../../components/Button/Button';

interface IProductForm {
  title: string;
  price: string;
  description: string;
}

const initialProductProps: IProductForm = {
  title: '',
  price: '',
  description: '',
};

export function ReactForm() {
  const [formProductData, setFormProductData] = useState<IProductForm>(initialProductProps);

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormProductData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmitProduct = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formProductData);
    setFormProductData(initialProductProps);
  };

  const { title, price, description } = formProductData;

  return (
    <Container>
      <form onSubmit={handleSubmitProduct}>
        <Input value={title} name="title" onChange={handleChangeInput} placeholder="Название продукта" />
        <br />
        <Input value={price} name="price" onChange={handleChangeInput} placeholder="Цена" />
        <br />
        <TextArea
          value={description}
          name="description"
          onChange={handleChangeInput}
          placeholder="Детальное описание"
        />
        <br />
        <Button type="submit">Отправить</Button>
      </form>
    </Container>
  );
}
