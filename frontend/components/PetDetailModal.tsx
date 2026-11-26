import React, { useState } from 'react';
import { X, MapPin, ShieldCheck, PawPrint, Minus, Plus } from 'lucide-react';
import type { Pet } from '../types/petpal';

interface PetDetailModalProps {
  pet: Pet | null;
  onClose: () => void;
  onProceedAdopt: (pet: Pet, quantity: number) => void;
}

export const PetDetailModal: React.FC<PetDetailModalProps> = ({
  pet,
  onClose,
  onProceedAdopt,
}) => {
  const [quantity, setQuantity] = useState<number>(1);

  if (!pet) return null;

  const handleDecrease = () => setQuantity((prev) => Math.max(1, prev - 1));
  const handleIncrease = () => setQuantity((prev) => Math.min(pet.stock, prev + 1));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
        <div className="px-4 pt-3 pb-2 flex justify-start">
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pb-6 space-y-4 max-h-[85vh] overflow-y-auto">
          <img
            src={pet.imageUrl}
            alt={pet.name}
            className="w-full h-52 object-cover rounded-xl"
          />

          <div>
            <h2 className="text-xl font-bold text-gray-900">{pet.name}</h2>
            <p className="text-sm text-gray-500">
              {pet.breed} • {pet.gender}
            </p>
            <p className="text-sm font-medium text-gray-700 mt-0.5">{pet.age}</p>
          </div>

          <hr className="border-gray-100" />

          <div className="flex items-start gap-2 text-xs text-gray-600">
            <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
            <span>
              {pet.shelterLocation} ({pet.shelterName})
            </span>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-800 mb-1">Cerita Hewan</h4>
            <p className="text-xs text-gray-600 leading-relaxed">{pet.story}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-800 mb-1.5">Kondisi Kesehatan</h4>
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>{pet.isVaccinated ? 'Sudah Vaksin' : 'Belum Vaksin'}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>{pet.isSterilized ? 'Sudah Steril' : 'Belum Steril'}</span>
              </div>
            </div>
          </div>

          <div className="bg-orange-50/70 border border-orange-100 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-orange-600">Jumlah Adopsi</p>
              <p className="text-[11px] text-gray-500">Stok tersedia: {pet.stock} ekor</p>
            </div>
            <div className="flex items-center gap-3 bg-white px-2.5 py-1 rounded-lg border border-orange-200">
              <button
                type="button"
                onClick={handleDecrease}
                disabled={quantity <= 1}
                className="text-gray-500 hover:text-orange-600 disabled:opacity-30"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-bold text-gray-800 w-4 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={handleIncrease}
                disabled={quantity >= pet.stock}
                className="text-orange-500 hover:text-orange-600 disabled:opacity-30"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <button
            onClick={() => onProceedAdopt(pet, quantity)}
            className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <span>Ajukan Adopsi ({quantity} Ekor)</span>
            <PawPrint className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
