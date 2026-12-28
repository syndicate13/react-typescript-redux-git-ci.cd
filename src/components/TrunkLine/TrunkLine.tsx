import { useEffect } from 'react';
import { PolylineProps } from 'react-leaflet/lib/Polyline';
import L, { LatLngExpression } from 'leaflet';
import { useMap } from 'react-leaflet';
import 'leaflet-textpath';

interface ICustomPolyline extends PolylineProps {
  lineOptions?: any;
  positions: LatLngExpression[] | LatLngExpression[][]; // Обязательное свойство positions
  text?: string;
}

// Объявляем расширение интерфейса Polyline
declare module 'leaflet' {
  interface Polyline {
    setText(text: string, options: any): this;
  }
}

export function TrunkLine({ positions, text, lineOptions }: ICustomPolyline) {
  const coordinateStart = Number(positions[0].toString().split(',')[1]);
  const coordinateEnd = Number(positions[positions.length - 1].toString().split(',')[1]);
  const lineDirection = coordinateEnd - coordinateStart;

  const map = useMap();

  useEffect(() => {
    const line = L.polyline(positions, {
      color: `${lineOptions.color}`,
      weight: Number(lineOptions.weight),
    }).addTo(map);

    line.setText(`${text}`, {
      repeat: false,
      center: true,
      offset: lineDirection < 0 ? 20 : -10,
      orientation: lineDirection < 0 ? 180 : 0,
      attributes: { fill: `#000` },
    });

    return () => {
      map.removeLayer(line);
    };
  }, [lineDirection, lineOptions.color, lineOptions.weight, map, positions, text]);

  return null;
}
