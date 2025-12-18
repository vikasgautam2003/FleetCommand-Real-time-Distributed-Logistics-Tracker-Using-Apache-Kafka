import L from 'leaflet';

const createIcon = (color: string) => {
  return new L.DivIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color:${color}; width: 15px; height: 15px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>`,
    iconSize: [15, 15],
    iconAnchor: [7, 7],
  });
};

export const TruckIcon = createIcon('#3b82f6');
export const DroneIcon = createIcon('#ef4444');
export const OtherIcon = createIcon('#22c55e');
