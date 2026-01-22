import { useState } from 'react';
import { Wrench, Trash2, Plus } from 'lucide-react';
import { VEHICLE_ELEMENTS } from '../types/vehicle';

export interface Repair {
  element_name: string;
  repair_type: 'repaint' | 'repair';
  cost: number;
}

interface RepairSelectorProps {
  repairs: Repair[];
  onRepairsChange: (repairs: Repair[]) => void;
}

const REPAIR_COSTS = {
  repaint: 80,
  repair: 100,
};

export function RepairSelector({ repairs, onRepairsChange }: RepairSelectorProps) {
  const [selectedElement, setSelectedElement] = useState('');
  const [repairType, setRepairType] = useState<'repaint' | 'repair'>('repaint');

  const addRepair = () => {
    if (!selectedElement) return;

    const newRepair: Repair = {
      element_name: selectedElement,
      repair_type: repairType,
      cost: REPAIR_COSTS[repairType],
    };

    onRepairsChange([...repairs, newRepair]);
    setSelectedElement('');
  };

  const removeRepair = (index: number) => {
    onRepairsChange(repairs.filter((_, i) => i !== index));
  };

  const totalCost = repairs.reduce((sum, repair) => sum + repair.cost, 0);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
          <Wrench className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Réparations & Peinture</h2>
          <p className="text-gray-500 text-sm">Ajoutez les travaux à effectuer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Élément du véhicule
          </label>
          <select
            value={selectedElement}
            onChange={(e) => setSelectedElement(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
          >
            <option value="">Sélectionner un élément...</option>
            {VEHICLE_ELEMENTS.map((element) => (
              <option key={element} value={element}>
                {element}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Type de travail
          </label>
          <select
            value={repairType}
            onChange={(e) => setRepairType(e.target.value as 'repaint' | 'repair')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
          >
            <option value="repaint">Peinture (80€)</option>
            <option value="repair">Réparation (100€)</option>
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={addRepair}
        disabled={!selectedElement}
        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Plus className="w-5 h-5" />
        Ajouter la Réparation
      </button>

      {repairs.length > 0 && (
        <div className="space-y-3 border-t pt-6">
          <h3 className="font-semibold text-gray-900 text-lg">
            Réparations ajoutées ({repairs.length})
          </h3>
          <div className="space-y-2">
            {repairs.map((repair, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{repair.element_name}</p>
                  <p className="text-sm text-gray-600">
                    {repair.repair_type === 'repaint' ? 'Peinture' : 'Réparation'}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-gray-900">{repair.cost}€</span>
                  <button
                    type="button"
                    onClick={() => removeRepair(index)}
                    className="text-red-500 hover:text-red-700 transition p-2 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center bg-orange-50 p-4 rounded-lg border border-orange-200 mt-4">
            <span className="font-semibold text-gray-900 text-lg">Total Réparations</span>
            <span className="font-bold text-orange-600 text-2xl">{totalCost.toFixed(2)}€</span>
          </div>
        </div>
      )}
    </div>
  );
}
