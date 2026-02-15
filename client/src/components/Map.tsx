import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet markers not showing in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icons
const originIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const destinationIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface RoutePath {
  lat: number;
  lng: number;
}

interface MapProps {
  center: [number, number];
  zoom: number;
  selectedRoutePath?: RoutePath[];
  origin?: [number, number];
  destination?: [number, number];
  routeColor?: string;
}

// Component to update map view when props change
function MapUpdater({ center, zoom, bounds }: { center: [number, number], zoom: number, bounds?: L.LatLngBounds }) {
  const map = useMap();
  
  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds, { padding: [50, 50] });
    } else {
      map.setView(center, zoom);
    }
  }, [center, zoom, bounds, map]);
  
  return null;
}

export default function Map({ center, zoom, selectedRoutePath, origin, destination, routeColor = '#3b82f6' }: MapProps) {
  const polylinePositions = selectedRoutePath?.map(p => [p.lat, p.lng] as [number, number]) || [];

  // Calculate bounds to fit markers and route
  let bounds: L.LatLngBounds | undefined;
  if (origin && destination) {
     bounds = L.latLngBounds([origin, destination]);
     if (polylinePositions.length > 0) {
       polylinePositions.forEach(p => bounds?.extend(p));
     }
  }

  return (
    <div className="h-full w-full relative z-0">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={true} 
        zoomControl={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {origin && (
          <Marker position={origin} icon={originIcon}>
            <Popup>Start Location</Popup>
          </Marker>
        )}

        {destination && (
          <Marker position={destination} icon={destinationIcon}>
            <Popup>Destination</Popup>
          </Marker>
        )}

        {polylinePositions.length > 0 && (
          <Polyline 
            positions={polylinePositions} 
            color={routeColor}
            weight={6}
            opacity={0.8}
            lineCap="round"
            lineJoin="round"
          />
        )}

        <MapUpdater center={center} zoom={zoom} bounds={bounds} />
      </MapContainer>
      
      {/* Decorative gradient overlay at bottom for depth */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background/40 to-transparent pointer-events-none z-[400]" />
    </div>
  );
}
