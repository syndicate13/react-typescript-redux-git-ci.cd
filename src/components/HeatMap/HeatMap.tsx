import React, { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat';

// Тип для точки
interface Point {
  // lat: number;
  // lng: number;
  intensity?: number; // Интенсивность точки (опционально)
}

// Пропсы для компонента HeatMap
interface HeatMapProps {
  points: Point[] | any; // Массив точек
  maxZoom?: number; // Максимальный зум
  radius?: number; // Радиус точки
  blur?: number; // Размытие
  max?: number; // Максимальная интенсивность
  gradient?: { [key: number]: string }; // Добавляем параметр gradient
  minOpacity?: number;
}

// Компонент для добавления тепловой карты на карту
export const HeatLayer: React.FC<HeatMapProps> = ({
  points,
  radius = 25,
  blur = 15,
  maxZoom = 8,
  // gradient = {
  //   0.1: 'blue', // Низкая интенсивность
  //   0.3: 'cyan', // Средняя интенсивность
  //   0.6: 'lime', // Выше средней
  //   0.8: 'yellow', // Высокая интенсивность
  //   1.0: 'red', // Максимальная интенсивность
  // },
  minOpacity = 1,
}) => {
  const map = useMap();

  // Преобразуем точки в формат, понятный для leaflet.heat
  const heatPoints = points.map((point: any) => [
    point[0], // Широта
    point[1], // Долгота
    point[2], // Интенсивность
  ]);

  // Находим максимальную интенсивность для нормализации
  const maxIntensity = Math.max(...points.map((point: any) => point[2]));

  // Добавляем тепловой слой на карту
  useEffect(() => {
    const heatLayer = (L as any).heatLayer(heatPoints, {
      radius,
      blur,
      maxZoom,
      max: maxIntensity, // Используем максимальную интенсивность для нормализации
      // gradient, // Градиент цветов
      // minOpacity, // Минимальная прозрачность
    });

    map.addLayer(heatLayer);

    // Очистка слоя при размонтировании компонента
    return () => {
      map.removeLayer(heatLayer);
    };
  }, [points, radius, blur, map, maxZoom, heatPoints, maxIntensity]);

  return null;
};
