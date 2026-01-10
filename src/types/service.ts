export type ServiceKey = 'seat' | 'baggage' | 'food' | 'fast';

export interface Service {
  id: number;
  key: ServiceKey;
  price: number;
  icon: string;
}
