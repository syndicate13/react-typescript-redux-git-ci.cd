import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Input } from '../../../../components/Input/Input';
import { TextArea } from '../../../../components/TextArea/TextArea';
import { useFetch } from '../../../../hooks/useFetch';
import { useForm } from 'react-hook-form';
import { memo, useCallback, useEffect, useState } from 'react';

interface IFormData {
  title: string;
  price: string;
  description: string;
}

const initialFormProps: IFormData = {
  title: '',
  price: '',
  description: '',
};

interface IProduct extends IFormData {
  id: string;
}

interface IProductList {
  products: IProduct[] | null;
  onDelete: (id: string) => void;
  onEdit: (product: IProduct) => void;
}

export function RestApi() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<IProduct | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<IFormData>({ defaultValues: initialFormProps });
  const { data, error, loading, refetch, isRefetching } = useFetch<IProduct[] | null>('http://localhost:3001/products');

  const onSubmit = async (data: IFormData) => {
    setServerError(null);
    const url = editingProduct
      ? `http://localhost:3001/products/${editingProduct.id}`
      : 'http://localhost:3001/products';
    const method = editingProduct ? 'PUT' : 'POST';

    try {
      const newProduct = { title: data.title.trim(), price: Number(data.price), description: data.description };
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProduct),
      });
      if (!response.ok) throw new Error(`Ошибка сервера ${response.status}`);
      reset(initialFormProps);
      setEditingProduct(null);

      refetch();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Неизвестная ошибка');
    }
  };

  const handleDelete = useCallback(
    async (id: string) => {
      setServerError(null);
      try {
        const response = await fetch(`http://localhost:3001/products/${id}`, {
          method: 'DELETE',
        });
        if (!response.ok) throw new Error(`Ошибка сервера ${response.status}`);
        refetch();
      } catch (err) {
        setServerError(err instanceof Error ? err.message : 'Неизвестная ошибка');
      }
    },
    [refetch],
  );

  const handleResetForm = useCallback(() => {
    reset(initialFormProps);
    setEditingProduct(null);
  }, [reset]);

  const handleEdit = useCallback(
    (product: IProduct) => {
      const { title, price, description } = product;
      setEditingProduct(product);
      reset({ title, price: String(price), description });
    },
    [reset],
  );

  return (
    <Container>
      {serverError && (
        <>
          <div>{serverError}</div>
          <br />
        </>
      )}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <h4>{editingProduct === null ? 'Добавить продукт' : 'Редактировать продукт'}</h4>
          <Input
            {...register('title', {
              required: 'Укажите название',
              minLength: { value: 3, message: 'Минимум 3 символа' },
            })}
            placeholder="Название продукта"
          />
          {errors.title && <span style={{ color: 'red' }}>{errors.title.message}</span>}
        </div>
        <br />
        <div>
          <Input
            className={errors.price && 'error'}
            {...register('price', {
              required: 'Укажите цену',
              validate: value => {
                const number = Number(value);
                if (Number.isNaN(number)) return 'Только число';
                if (number <= 0) return 'Цена должна быть больше 0';
                return true;
              },
            })}
            type="text"
            placeholder="Цена"
          />
          {errors.price && <span style={{ color: 'red' }}>{errors.price.message}</span>}
        </div>
        <br />
        <div>
          <TextArea
            {...register('description', {
              required: 'Описание товара должно быть!',
              minLength: { value: 10, message: 'Минимум 10 символа' },
            })}
            placeholder="Детальное описание"
          />
          {errors.description && <span>{errors.description.message}</span>}
        </div>
        <br />
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button type="submit" disabled={isSubmitting || !isValid}>
            Отправить
          </Button>

          {editingProduct && (
            <Button color="dark" onClick={handleResetForm}>
              Отмена
            </Button>
          )}
        </div>
      </form>
      {error && <p>{error}</p>}
      {loading && <p>Загрузка ...</p>}
      {isRefetching && <p>Обновление...</p>}
      {!loading && !error && <ProductList products={data} onDelete={handleDelete} onEdit={handleEdit} />}
    </Container>
  );
}

const ProductList = memo(({ products, onDelete, onEdit }: IProductList) => {
  if (!products) return null;
  if (!products?.length) return <p>Список пуст</p>;
  return (
    <>
      {products && (
        <ul style={{ paddingLeft: '0' }}>
          {products.map(product => {
            const { id, title, description, price } = product;
            return (
              <li
                key={id}
                style={{
                  display: 'flex',
                  gap: '2rem',
                  justifyContent: 'space-between',
                  paddingBottom: '1rem',
                  borderBottom: '0.1rem dashed',
                  marginBottom: '1rem',
                }}
              >
                <div>
                  <b>
                    {title} - {price} &#8381;
                  </b>
                  <br />
                  {description}
                </div>
                <div>
                  <Button size="small" color="light" onClick={() => onEdit(product)}>
                    Редактировать
                  </Button>
                  <Button size="small" color="dark" onClick={() => onDelete(id)}>
                    Удалить
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
});
