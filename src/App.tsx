import { useState, useEffect } from 'react';
import { Car, Plus, X } from 'lucide-react';
import { supabase } from './lib/supabase';
import { VehicleWithRepairs } from './types/vehicle';
import { VehicleForm, VehicleFormData } from './components/VehicleForm';
import { RepairSelector, Repair } from './components/RepairSelector';
import { ProfitBreakdown } from './components/ProfitBreakdown';
import { VehicleList } from './components/VehicleList';
import { Dashboard } from './components/Dashboard';

function App() {
  const [vehicles, setVehicles] = useState<VehicleWithRepairs[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [currentVehicle, setCurrentVehicle] = useState<VehicleFormData | null>(null);
  const [currentRepairs, setCurrentRepairs] = useState<Repair[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const { data: vehiclesData, error: vehiclesError } = await supabase
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false });

      if (vehiclesError) throw vehiclesError;

      const vehiclesWithRepairs = await Promise.all(
        (vehiclesData || []).map(async (vehicle) => {
          const { data: repairs } = await supabase
            .from('vehicle_repairs')
            .select('*')
            .eq('vehicle_id', vehicle.id);

          return {
            ...vehicle,
            repairs: repairs || [],
          };
        })
      );

      setVehicles(vehiclesWithRepairs);
    } catch (error) {
      console.error('Error loading vehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVehicleSubmit = async (vehicleData: VehicleFormData) => {
    setCurrentVehicle(vehicleData);
  };

  const handleSaveVehicle = async () => {
    if (!currentVehicle) return;

    try {
      const { data: vehicleData, error: vehicleError } = await supabase
        .from('vehicles')
        .insert([
          {
            ...currentVehicle,
            statut: 'en_stock',
          },
        ])
        .select()
        .single();

      if (vehicleError) throw vehicleError;

      if (currentRepairs.length > 0) {
        const repairsToInsert = currentRepairs.map((repair) => ({
          vehicle_id: vehicleData.id,
          element_name: repair.element_name,
          repair_type: repair.repair_type,
          cost: repair.cost,
        }));

        const { error: repairsError } = await supabase
          .from('vehicle_repairs')
          .insert(repairsToInsert);

        if (repairsError) throw repairsError;
      }

      await loadVehicles();
      setShowForm(false);
      setCurrentVehicle(null);
      setCurrentRepairs([]);
    } catch (error) {
      console.error('Error saving vehicle:', error);
      alert('Erreur lors de la sauvegarde du véhicule');
    }
  };

  const handleDeleteVehicle = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce véhicule ?')) return;

    try {
      const { error } = await supabase.from('vehicles').delete().eq('id', id);

      if (error) throw error;

      await loadVehicles();
    } catch (error) {
      console.error('Error deleting vehicle:', error);
      alert('Erreur lors de la suppression du véhicule');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <Car className="w-16 h-16 text-blue-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <Car className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">AutoProfit Pro</h1>
                <p className="text-blue-100 mt-1">
                  Gérez vos achats-reventes de véhicules en toute simplicité
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-6 py-3 rounded-lg transition flex items-center gap-2 shadow-lg"
            >
              {showForm ? (
                <>
                  <X className="w-5 h-5" />
                  Annuler
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  Nouveau Véhicule
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showForm && <Dashboard vehicles={vehicles} />}

        {showForm && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <VehicleForm onSubmit={handleVehicleSubmit} />
              <RepairSelector repairs={currentRepairs} onRepairsChange={setCurrentRepairs} />
            </div>

            {currentVehicle && (
              <>
                <ProfitBreakdown vehicle={currentVehicle} repairs={currentRepairs} />
                <div className="flex justify-end">
                  <button
                    onClick={handleSaveVehicle}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg transition shadow-lg shadow-green-600/30 text-lg"
                  >
                    Enregistrer le Véhicule
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {!showForm && (
          <div className="mt-8">
            <VehicleList vehicles={vehicles} onDelete={handleDeleteVehicle} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
