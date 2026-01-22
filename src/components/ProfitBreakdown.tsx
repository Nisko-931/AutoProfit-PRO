import { TrendingUp, TrendingDown, DollarSign, FileText, Wrench, CreditCard } from 'lucide-react';
import { Repair } from './RepairSelector';
import { VehicleFormData } from './VehicleForm';

interface ProfitBreakdownProps {
  vehicle: VehicleFormData;
  repairs: Repair[];
}

export function ProfitBreakdown({ vehicle, repairs }: ProfitBreakdownProps) {
  const totalRepairs = repairs.reduce((sum, repair) => sum + repair.cost, 0);
  const totalCosts = vehicle.prix_achat + vehicle.prix_carte_grise + totalRepairs;
  const profit = vehicle.prix_vente - totalCosts;
  const profitPercentage = ((profit / totalCosts) * 100).toFixed(2);
  const isProfit = profit >= 0;

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl shadow-lg p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-12 h-12 ${isProfit ? 'bg-green-500' : 'bg-red-500'} rounded-lg flex items-center justify-center`}>
          {isProfit ? (
            <TrendingUp className="w-6 h-6 text-white" />
          ) : (
            <TrendingDown className="w-6 h-6 text-white" />
          )}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analyse de Rentabilité</h2>
          <p className="text-gray-500 text-sm">Détail complet de votre opération</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Prix d'Achat</h3>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Montant payé</span>
            <span className="font-bold text-gray-900 text-xl">
              {vehicle.prix_achat.toFixed(2)}€
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Carte Grise</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">CV Fiscaux</span>
              <span className="font-medium text-gray-900">{vehicle.cv_fiscaux} CV</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t">
              <span className="text-gray-600">Coût total</span>
              <span className="font-bold text-gray-900 text-xl">
                {vehicle.prix_carte_grise.toFixed(2)}€
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg">
              Réparations ({repairs.length})
            </h3>
          </div>
          {repairs.length > 0 ? (
            <div className="space-y-2">
              {repairs.map((repair, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center text-sm py-2 border-b last:border-b-0"
                >
                  <div>
                    <span className="text-gray-900 font-medium">{repair.element_name}</span>
                    <span className="text-gray-500 text-xs ml-2">
                      ({repair.repair_type === 'repaint' ? 'Peinture' : 'Réparation'})
                    </span>
                  </div>
                  <span className="font-medium text-gray-900">{repair.cost.toFixed(2)}€</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-3 border-t-2">
                <span className="text-gray-600 font-semibold">Total réparations</span>
                <span className="font-bold text-gray-900 text-xl">
                  {totalRepairs.toFixed(2)}€
                </span>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">Aucune réparation prévue</p>
          )}
        </div>

        <div className="bg-gradient-to-r from-slate-700 to-slate-900 rounded-lg p-5 shadow-lg text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold text-lg">Coûts Totaux</h3>
          </div>
          <div className="space-y-2 text-sm opacity-90">
            <div className="flex justify-between">
              <span>Prix d'achat</span>
              <span>{vehicle.prix_achat.toFixed(2)}€</span>
            </div>
            <div className="flex justify-between">
              <span>Carte grise</span>
              <span>{vehicle.prix_carte_grise.toFixed(2)}€</span>
            </div>
            <div className="flex justify-between">
              <span>Réparations</span>
              <span>{totalRepairs.toFixed(2)}€</span>
            </div>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-white/30 mt-3">
            <span className="font-bold text-lg">TOTAL INVESTI</span>
            <span className="font-bold text-2xl">{totalCosts.toFixed(2)}€</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-5 shadow-lg text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold text-lg">Prix de Vente Prévu</h3>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-blue-100">Montant espéré</span>
            <span className="font-bold text-3xl">{vehicle.prix_vente.toFixed(2)}€</span>
          </div>
        </div>

        <div
          className={`${
            isProfit
              ? 'bg-gradient-to-r from-green-500 to-green-600'
              : 'bg-gradient-to-r from-red-500 to-red-600'
          } rounded-xl p-6 shadow-xl text-white`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              {isProfit ? (
                <TrendingUp className="w-6 h-6 text-white" />
              ) : (
                <TrendingDown className="w-6 h-6 text-white" />
              )}
            </div>
            <h3 className="font-bold text-xl">
              {isProfit ? 'BÉNÉFICE NET' : 'PERTE'}
            </h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-lg opacity-90">Résultat</span>
              <span className="font-bold text-4xl">{Math.abs(profit).toFixed(2)}€</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-white/30">
              <span className="text-lg opacity-90">Marge</span>
              <span className="font-bold text-2xl">
                {isProfit ? '+' : '-'}{Math.abs(parseFloat(profitPercentage))}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">Résumé de l'opération</h4>
        <div className="text-sm text-blue-800 space-y-1">
          <p>
            <span className="font-medium">Véhicule:</span> {vehicle.marque} {vehicle.modele}{' '}
            {vehicle.annee}
          </p>
          <p>
            <span className="font-medium">Investissement total:</span> {totalCosts.toFixed(2)}€
          </p>
          <p>
            <span className="font-medium">Prix de vente:</span> {vehicle.prix_vente.toFixed(2)}€
          </p>
          <p className="font-bold pt-2">
            {isProfit ? (
              <>Vous gagnez {profit.toFixed(2)}€ sur cette vente</>
            ) : (
              <>Attention: perte potentielle de {Math.abs(profit).toFixed(2)}€</>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
