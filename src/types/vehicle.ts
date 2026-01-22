export interface Vehicle {
  id: string;
  marque: string;
  modele: string;
  annee: number;
  cv_fiscaux: number;
  prix_achat: number;
  prix_vente: number;
  prix_carte_grise: number;
  statut: 'en_stock' | 'vendu' | 'en_preparation';
  user_id?: string;
  created_at: string;
  sold_at?: string;
}

export interface VehicleRepair {
  id: string;
  vehicle_id: string;
  element_name: string;
  repair_type: 'repaint' | 'repair';
  cost: number;
  created_at: string;
}

export interface VehicleWithRepairs extends Vehicle {
  repairs: VehicleRepair[];
}

export const VEHICLE_ELEMENTS = [
  'Pare-choc avant',
  'Pare-choc arrière',
  'Capot',
  'Aile avant gauche',
  'Aile avant droite',
  'Portière avant gauche',
  'Portière avant droite',
  'Portière arrière gauche',
  'Portière arrière droite',
  'Hayon/Coffre',
  'Toit',
  'Rétroviseur gauche',
  'Rétroviseur droit',
  'Phare avant gauche',
  'Phare avant droit',
  'Feu arrière gauche',
  'Feu arrière droit',
];
