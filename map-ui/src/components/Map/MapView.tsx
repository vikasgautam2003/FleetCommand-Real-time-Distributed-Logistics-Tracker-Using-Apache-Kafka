'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import io from 'socket.io-client';
import { Vehicle } from '@/types/vehicle';
import { TruckIcon, DroneIcon, OtherIcon } from '../Icons';

const CENTER: [number, number] = [19.076, 72.8777];

export default function MapView() {
  const [vehicles, setVehicles] = useState<Map<string, Vehicle>>(new Map());
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const socket = io('http://localhost:4000');

    socket.on('connect', () => {
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('location-update', (data: Vehicle) => {
      setVehicles((prev) => {
        const updated = new Map(prev);
        updated.set(data.id, data);
        return updated;
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const getIcon = (type: Vehicle['type']) => {
    if (type === 'truck') return TruckIcon;
    if (type === 'drone') return DroneIcon;
    return OtherIcon;
  };

  return (
    <div className="relative">
      <div className="absolute top-4 right-4 z-[1000] bg-white px-4 py-2 rounded-full shadow-md font-bold flex items-center">
        <div className={`w-3 h-3 rounded-full mr-2 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
        {isConnected ? `Live: ${vehicles.size} Vehicles` : 'Connecting...'}
      </div>

      <MapContainer center={CENTER} zoom={13} scrollWheelZoom>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {Array.from(vehicles.values()).map((vehicle) => (
          <Marker
            key={vehicle.id}
            position={[vehicle.lat, vehicle.lng]}
            icon={getIcon(vehicle.type)}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg uppercase">{vehicle.id}</h3>
                <p>Type: <span className="capitalize">{vehicle.type}</span></p>
                <p className={vehicle.speed > 100 ? 'text-red-600 font-bold' : ''}>
                  Speed: {vehicle.speed} km/h
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
