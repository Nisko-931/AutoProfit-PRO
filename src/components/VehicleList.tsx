import { Car, TrendingUp, Calendar, Trash2 } from 'lucide-react';
import { VehicleWithRepairs } from '../types/vehicle';

interface VehicleListProps {
  vehicles: VehicleWithRepairs[];
  onDelete: (id: string) => void;
}

export function VehicleList({ vehicles, onDelete }: VehicleListProps) {
  if (vehicles.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <Car className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun véhicule</h3>
        <p className="text-gray-500">
          Commencez par ajouter votre premier véhicule pour suivre vos bénéfices
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Mes Véhicules ({vehicles.length})
      </h2>
      {vehicles.map((vehicle) => {
        const totalRepairs = vehicle.repairs?.reduce((sum, r) => sum + r.cost, 0) || 0;
        const totalCosts = vehicle.prix_achat + vehicle.prix_carte_grise + totalRepairs;
        const profit = vehicle.prix_vente - totalCosts;
        const isProfit = profit >= 0;

        return (
          <div
            key={vehicle.id}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition border border-gray-100"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Car className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {vehicle.marque} {vehicle.modele}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {vehicle.annee}
                    </span>
                    <span className="bg-gray-100 px-2 py-1 rounded">
                      {vehicle.cv_fiscaux} CV
                    </span>
                    <span
                      className={`px-2 py-1 rounded font-medium ${
                        vehicle.statut === 'vendu'
                          ? 'bg-green-100 text-green-700'
                          : vehicle.statut === 'en_preparation'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {vehicle.statut === 'vendu'
                        ? 'Vendu'
                        : vehicle.statut === 'en_preparation'
                        ? 'En préparation'
                        : 'En stock'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Prix d'achat</p>
                      <p className="font-bold text-gray-900">{vehicle.prix_achat.toFixed(2)}€</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Carte grise</p>
                      <p className="font-bold text-gray-900">
                        {vehicle.prix_carte_grise.toFixed(2)}€
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Réparations</p>
                      <p className="font-bold text-gray-900">{totalRepairs.toFixed(2)}€</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Prix de vente</p>
                      <p className="font-bold text-gray-900">{vehicle.prix_vente.toFixed(2)}€</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div
                  className={`${
                    isProfit ? 'bg-green-500' : 'bg-red-500'
                  } text-white px-4 py-2 rounded-lg flex items-center gap-2`}
                >
                  <TrendingUp className="w-5 h-5" />
                  <div className="text-right">
                    <p className="text-xs opacity-90">Bénéfice</p>
                    <p className="font-bold text-lg">
                      {isProfit ? '+' : '-'}
                      {Math.abs(profit).toFixed(2)}€
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onDelete(vehicle.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition"
                  title="Supprimer"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {vehicle.repairs && vehicle.repairs.length > 0 && (
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-600 mb-2">
                  Réparations effectuées ({vehicle.repairs.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {vehicle.repairs.map((repair, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded border border-orange-200"
                    >
                      {repair.element_name} ({repair.repair_type === 'repaint' ? 'Peinture' : 'Réparation'})
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
