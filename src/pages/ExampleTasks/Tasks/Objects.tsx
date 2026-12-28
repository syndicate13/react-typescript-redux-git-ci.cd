import { ChangeEvent, FormEvent, useState } from 'react';
import { Input } from '../../../components/Input/Input';
import { Button } from '../../../components/Button/Button';

export function Objects() {
  const [user, setUser] = useState({
    name: 'Ihor',
    skills: ['JS', 'React'],
    address: { city: 'Moscow', zip: '123456' },
  });
  const [skill, setSkill] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');

  const addSkill = (newSkill: string) => {
    setUser({ ...user, skills: [...user.skills, newSkill] });
  };

  const handleAddSkill = (e: ChangeEvent<HTMLInputElement>) => {
    setSkill(e.target.value);
  };

  const handleUpdateCity = (e: ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
  };
  const handleUpdateZip = (e: ChangeEvent<HTMLInputElement>) => {
    setZip(e.target.value);
  };

  const onSubmitForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addSkill(skill);
    setSkill('');
  };
  const onSubmitCityForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCity('');
  };
  const onSubmitZipForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setZip('');
  };

  const removeSkill = (skillToRemove: string) => {
    setUser({
      ...user,
      skills: user.skills.filter(skill => skill !== skillToRemove),
    });
  };

  const updateCity = (newCity: string) => {
    setUser({ ...user, address: { ...user.address, city: newCity } });
  };

  const updateZip = (newZip: string) => {
    setUser({ ...user, address: { ...user.address, zip: newZip } });
  };

  return (
    <>
      <h1>Работа с объектами</h1>
      {user.name}
      <ul>
        {user.skills.map((skill, index) => {
          return (
            <li key={skill} onClick={() => removeSkill(skill)}>
              {skill}
            </li>
          );
        })}
      </ul>
      <form action="" onSubmit={onSubmitForm}>
        <Input value={skill} placeholder={'Название скила'} onChange={handleAddSkill} />
        <br />
        <Button type="submit" disabled={skill.length === 0}>
          Добавить скилл
        </Button>
      </form>

      <br />

      <address>
        {user.address.city}, {user.address.zip}
      </address>

      <form action="" onSubmit={onSubmitCityForm}>
        <Input value={city} placeholder={'Название города'} onChange={handleUpdateCity} />
        <br />
        <Button type="submit" disabled={city.length === 0} onClick={() => updateCity(city)}>
          Добавить Город или изменить
        </Button>
      </form>

      <form action="" onSubmit={onSubmitZipForm}>
        <Input value={zip} placeholder={'Zip'} onChange={handleUpdateZip} />
        <br />
        <Button type="submit" disabled={zip.length === 0} onClick={() => updateZip(zip)}>
          Добавить Zip или изменить
        </Button>
      </form>
      <br />
    </>
  );
}
