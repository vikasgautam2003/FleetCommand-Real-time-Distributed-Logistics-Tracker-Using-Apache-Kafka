// types/vehicle.ts
export interface Vehicle {
    id: string;
    type: 'truck' | 'drone' | 'other';
    lat: number;
    lng: number;
    speed: number;
}