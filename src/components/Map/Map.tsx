import React from 'react';
import {
  Circle,
  FeatureGroup,
  LayerGroup,
  LayersControl,
  MapContainer,
  Marker,
  Polygon,
  Popup,
  Rectangle,
  SVGOverlay,
  TileLayer,
  useMap,
} from 'react-leaflet';
import L, { Icon, LatLngBoundsExpression, LatLngExpression } from 'leaflet';
import { addressPoints } from './realworld.10000';
import data_heat_map from './atski.json';
import { TrunkLine } from '../TrunkLine/TrunkLine';
import { HeatLayer } from '../HeatMap/HeatMap';
import { RulerControl } from '../RulerContro/RulerContro';

import IconMarker from './assets/location.svg';
import 'leaflet/dist/leaflet.css';
import './Map.scss';
import styles from './Map.module.scss';

interface ICoordinatesProps {
  coordinate: [number, number];
  place: string | any;
  id: string;
}

const coordinates: ICoordinatesProps[] = [
  {
    coordinate: [45.109200065732175, 35.472387912335655],
    place: 'Пляж Ривьера',
    id: '1',
  },
  {
    coordinate: [45.02252713621203, 35.38326760605058],
    place: (
      <p>
        Феодосия. <br /> Адмиральский бульвар 32, кв 6
      </p>
    ),
    id: '2',
  },
  {
    coordinate: [45.06969521403356, 35.392155816841665],
    place: 'Нефтебаза',
    id: '3',
  },
];

const skater = new Icon({
  iconUrl: IconMarker,
  iconSize: [23, 32],
  iconAnchor: [13, 32],
  // popupAnchor: [25, -25],
});

const position: [number, number] = [45.03193, 35.38243];
const fillBlueOptions = { fillColor: 'blue' };
const blackOptions = { color: 'black' };
const limeOptions = { color: 'red', weight: 3 };
const purpleOptions = { color: 'purple' };
//const redOptions = { color: 'red' };
const rectangle: LatLngBoundsExpression = [
  [45.02565571544589, 35.20559144529228],
  [44.98717379833072, 35.28009248288993],
];
const polygon: LatLngExpression[] | LatLngExpression[][] | LatLngExpression[][][] = [
  [45.03612413706679, 35.38102937253838],
  [45.156164867201284, 35.24938174441622],
  [45.071167140812925, 35.22996736081962],
];

const polyline: LatLngExpression[] | LatLngExpression[][] = [
  [45.07926, 35.91418],
  [46.144474, 32.353379],
];

const boundsSVGOverlay: LatLngBoundsExpression = [
  [44.98002144741637, 35.29607363894747],
  [44.94492224505498, 35.40593692019747],
];

function MyComponent() {
  const map = useMap();
  console.log(
    'map center:',
    map.getCenter(),
    map.distance([44.98002144741637, 35.29607363894747], [44.94492224505498, 35.40593692019747]),
  );
  return null;
}

export function Map() {
  const filter_data_heart_map = data_heat_map.features.map(feature => {
    return [...feature.geometry.coordinates, Math.random()];
  });
  // const filter_data_heart_map = [
  //   [55.936081, 58.000994, 0.1],
  //   [55.836081, 58.000994, 0.5],
  //   [55.736081, 58.000994, 1.0],
  // ];

  console.log(filter_data_heart_map);

  return (
    <div className={styles.mapContainer}>
      <MapContainer center={position} zoom={11} crs={L.CRS.EPSG3857} scrollWheelZoom={true} className={styles.map}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RulerControl />
        <MyComponent />

        <LayersControl position="topright">
          <LayersControl.Overlay name="Marker with popup">
            <Marker position={position}>
              <Popup>
                A pretty CSS3 popup. <br /> Easily customizable.
              </Popup>
            </Marker>
          </LayersControl.Overlay>
          <LayersControl.Overlay checked name="Layer group with circles">
            <LayerGroup>
              <Circle center={position} pathOptions={{ fillColor: 'blue' }} radius={200} />
              <Circle center={position} pathOptions={{ fillColor: 'red' }} radius={100} stroke={false} />
              <LayerGroup>
                <Circle center={[51.51, -0.08]} pathOptions={{ color: 'green', fillColor: 'green' }} radius={100} />
              </LayerGroup>
            </LayerGroup>
          </LayersControl.Overlay>
          <LayersControl.Overlay name="Feature group">
            <FeatureGroup pathOptions={{ color: 'purple' }}>
              <Popup>Popup in FeatureGroup</Popup>
              <Circle center={[51.51, -0.06]} radius={200} />
              <Rectangle bounds={rectangle} />
            </FeatureGroup>
          </LayersControl.Overlay>
        </LayersControl>

        {coordinates.map(location => {
          return (
            <Marker icon={skater} position={location.coordinate} key={location.id}>
              <Popup className="popup">{location.place}</Popup>
            </Marker>
          );
        })}

        {/* Тепловая карта */}
        {/*{data_heat_map.features.map(point => {*/}
        {/*  return (*/}
        {/*    <Marker*/}
        {/*      icon={skater}*/}
        {/*      position={[point.geometry.coordinates[0], point.geometry.coordinates[1]]}*/}
        {/*      key={point.geometry.coordinates[0]}*/}
        {/*    ></Marker>*/}
        {/*  );*/}
        {/*})}*/}

        <HeatLayer points={filter_data_heart_map} />
        <HeatLayer points={addressPoints} />

        <Circle center={position} pathOptions={fillBlueOptions} radius={500}>
          <Popup className="popup">Popup in CircleMarker</Popup>
        </Circle>

        <Rectangle bounds={rectangle} pathOptions={blackOptions}>
          <Popup className="popup">Квадрат. Гора Клементьева, место полетов</Popup>
        </Rectangle>

        <Polygon pathOptions={purpleOptions} positions={polygon}>
          <Popup className="popup">Треугольник или что-то другое по форме</Popup>
        </Polygon>

        <TrunkLine lineOptions={limeOptions} positions={polyline} text="Транк какой-то" />

        {/*<Polyline pathOptions={limeOptions} positions={polyline}>*/}
        {/*  <Tooltip direction="bottom" offset={[0, 20]} opacity={1} permanent>*/}
        {/*    permanent Tooltip for Rectangle*/}
        {/*  </Tooltip>*/}
        {/*  <Popup className="popup">Линия</Popup>*/}
        {/*</Polyline>*/}

        <SVGOverlay attributes={{ stroke: 'red' }} bounds={boundsSVGOverlay}>
          <rect x="0" y="0" width="100%" height="100%" fill="blue" />
          <circle r="5" cx="10" cy="10" fill="red" />
          <text x="50%" y="50%" stroke="white">
            text
          </text>
        </SVGOverlay>
      </MapContainer>
    </div>
  );
}
