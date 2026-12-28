import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-ruler';
import 'leaflet-ruler/src/leaflet-ruler.css';

export const RulerControl = () => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    // Инициализация линейки
    const ruler = L.control.ruler({
      position: 'topleft', // Позиция на карте
      circleMarker: {
        color: '#ff0000', // Цвет маркера
        radius: 2,
      },
      lineStyle: {
        color: '#ff0000', // Цвет линии
        dashArray: '5,5', // Пунктирная линия
      },
      lengthUnit: {
        display: 'km', // Единицы измерения расстояния
        decimal: 2, // Количество знаков после запятой
        factor: 1, // Пересчет из метров в километры
        label: 'Расстояние:',
      },
      angleUnit: {
        display: '&deg;', // Единицы измерения углов
        decimal: 2, // Количество знаков после запятой
        label: 'Угол:',
      },
    });

    // Добавление линейки на карту
    ruler.addTo(map);

    // Очистка при размонтировании компонента
    return () => {
      ruler.remove();
    };
  }, [map]); // Зависимость от map

  return null; // Компонент не рендерит ничего в DOM
};
