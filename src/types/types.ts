// leaflet-ruler.d.ts
import 'leaflet';

declare module 'leaflet' {
  namespace control {
    function ruler(options?: any): Control;
  }
}
