import { useState } from 'react';
import { Car, Plus } from 'lucide-react';
import { calculateCarteGrise, REGIONS } from '../utils/carteGriseCalculator';

interface VehicleFormProps {
  onSubmit: (vehicle: VehicleFormData) => void;
  initialData?: VehicleFormData;
}

export interface VehicleFormData {
  marque: string;
  modele: string;
  annee: number;
  cv_fiscaux: number;
  prix_achat: number;
  prix_vente: number;
  prix_carte_grise: number;
}

export function VehicleForm({ onSubmit, initialData }: VehicleFormProps) {
  const [formData, setFormData] = useState<VehicleFormData>(
    initialData || {
      marque: '',
      modele: '',
      annee: new Date().getFullYear(),
      cv_fiscaux: 5,
      prix_achat: 0,
      prix_vente: 0,
      prix_carte_grise: 0,
    }
  );

  const [selectedRegion, setSelectedRegion] = useState(REGIONS[7]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateCarteGrise = (cvFiscaux: number, regionTarif: number) => {
    const calculation = calculateCarteGrise(cvFiscaux, regionTarif);
    setFormData({ ...formData, cv_fiscaux: cvFiscaux, prix_carte_grise: calculation.total });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
          <Car className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Nouveau Véhicule</h2>
          <p className="text-gray-500 text-sm">Ajoutez les détails du véhicule</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Marque
          </label>
          <input
            type="text"
            required
            value={formData.marque}
            onChange={(e) => setFormData({ ...formData, marque: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="ex: Renault, Peugeot..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Modèle
          </label>
          <input
            type="text"
            required
            value={formData.modele}
            onChange={(e) => setFormData({ ...formData, modele: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="ex: Clio, 308..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Année
          </label>
          <input
            type="number"
            required
            value={formData.annee}
            onChange={(e) => setFormData({ ...formData, annee: parseInt(e.target.value) })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            min="1990"
            max={new Date().getFullYear() + 1}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Région (pour carte grise)
          </label>
          <select
            value={selectedRegion.name}
            onChange={(e) => {
              const region = REGIONS.find((r) => r.name === e.target.value)!;
              setSelectedRegion(region);
              updateCarteGrise(formData.cv_fiscaux, region.tarif);
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          >
            {REGIONS.map((region) => (
              <option key={region.name} value={region.name}>
                {region.name} ({region.tarif}€/CV)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            CV Fiscaux
          </label>
          <input
            type="number"
            required
            value={formData.cv_fiscaux}
            onChange={(e) => {
              const cv = parseInt(e.target.value);
              updateCarteGrise(cv, selectedRegion.tarif);
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            min="1"
            max="50"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Prix Carte Grise
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.01"
              required
              value={formData.prix_carte_grise}
              onChange={(e) =>
                setFormData({ ...formData, prix_carte_grise: parseFloat(e.target.value) })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-gray-50"
              readOnly
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              €
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Calculé automatiquement</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Prix d'Achat
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.01"
              required
              value={formData.prix_achat}
              onChange={(e) =>
                setFormData({ ...formData, prix_achat: parseFloat(e.target.value) })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              placeholder="0.00"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              €
            </span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Prix de Vente Prévu
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.01"
              required
              value={formData.prix_vente}
              onChange={(e) =>
                setFormData({ ...formData, prix_vente: parseFloat(e.target.value) })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              placeholder="0.00"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              €
            </span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30"
      >
        <Plus className="w-5 h-5" />
        Ajouter le Véhicule
      </button>
    </form>
  );
}
