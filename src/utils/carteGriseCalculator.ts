export const REGIONS = [
  { name: 'Auvergne-Rhône-Alpes', tarif: 43 },
  { name: 'Bourgogne-Franche-Comté', tarif: 51 },
  { name: 'Bretagne', tarif: 51 },
  { name: 'Centre-Val de Loire', tarif: 44.76 },
  { name: 'Corse', tarif: 27 },
  { name: 'Grand Est', tarif: 44 },
  { name: 'Hauts-de-France', tarif: 33.90 },
  { name: 'Île-de-France', tarif: 46.15 },
  { name: 'Normandie', tarif: 33.90 },
  { name: 'Nouvelle-Aquitaine', tarif: 41 },
  { name: 'Occitanie', tarif: 44 },
  { name: 'Pays de la Loire', tarif: 51 },
  { name: "Provence-Alpes-Côte d'Azur", tarif: 51.20 },
];

export interface CarteGriseCalculation {
  tarifRegional: number;
  taxeFixe: number;
  taxeGestion: number;
  total: number;
}

export function calculateCarteGrise(
  cvFiscaux: number,
  regionTarif: number
): CarteGriseCalculation {
  const tarifRegional = cvFiscaux * regionTarif;
  const taxeFixe = 11;
  const taxeGestion = 4;
  const total = tarifRegional + taxeFixe + taxeGestion;

  return {
    tarifRegional: Math.round(tarifRegional * 100) / 100,
    taxeFixe,
    taxeGestion,
    total: Math.round(total * 100) / 100,
  };
}
