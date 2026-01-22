import { TrendingUp, DollarSign, Car, ShoppingCart } from 'lucide-react';
import { VehicleWithRepairs } from '../types/vehicle';

interface DashboardProps {
  vehicles: VehicleWithRepairs[];
}

export function Dashboard({ vehicles }: DashboardProps) {
  const totalVehicles = vehicles.length;
  const vehiclesSold = vehicles.filter((v) => v.statut === 'vendu').length;
  const vehiclesInStock = vehicles.filter((v) => v.statut === 'en_stock').length;

  const totalInvested = vehicles.reduce((sum, vehicle) => {
    const repairs = vehicle.repairs?.reduce((s, r) => s + r.cost, 0) || 0;
    return sum + vehicle.prix_achat + vehicle.prix_carte_grise + repairs;
  }, 0);

  const totalRevenue = vehicles
    .filter((v) => v.statut === 'vendu')
    .reduce((sum, vehicle) => sum + vehicle.prix_vente, 0);

  const totalProfit = vehicles.reduce((sum, vehicle) => {
    const repairs = vehicle.repairs?.reduce((s, r) => s + r.cost, 0) || 0;
    const costs = vehicle.prix_achat + vehicle.prix_carte_grise + repairs;
    return sum + (vehicle.prix_vente - costs);
  }, 0);

  const averageProfit = totalVehicles > 0 ? totalProfit / totalVehicles : 0;

  const stats = [
    {
      label: 'Véhicules Total',
      value: totalVehicles,
      icon: Car,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'En Stock',
      value: vehiclesInStock,
      icon: ShoppingCart,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      label: 'Vendus',
      value: vehiclesSold,
      icon: TrendingUp,
      color: 'bg-green-500',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Bénéfice Total',
      value: `${totalProfit.toFixed(0)}€`,
      icon: DollarSign,
      color: totalProfit >= 0 ? 'bg-green-500' : 'bg-red-500',
      textColor: totalProfit >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: totalProfit >= 0 ? 'bg-green-50' : 'bg-red-50',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
            <p className={`text-3xl font-bold ${stat.textColor}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-blue-100 text-sm mb-2">Investissement Total</p>
          <p className="text-3xl font-bold mb-1">{totalInvested.toFixed(2)}€</p>
          <p className="text-blue-100 text-xs">Montant total investi</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-green-100 text-sm mb-2">Chiffre d'Affaires</p>
          <p className="text-3xl font-bold mb-1">{totalRevenue.toFixed(2)}€</p>
          <p className="text-green-100 text-xs">Ventes réalisées</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-orange-100 text-sm mb-2">Bénéfice Moyen</p>
          <p className="text-3xl font-bold mb-1">{averageProfit.toFixed(2)}€</p>
          <p className="text-orange-100 text-xs">Par véhicule</p>
        </div>
      </div>
    </div>
  );
}
