import React from 'react';
import { Heart, MapPin } from 'lucide-react';
import type { Pet } from '../types/petpal';

interface PetCardProps {
  pet: Pet;
  isSaved: boolean;
  onToggleSave: (e: React.MouseEvent, petId: string) => void;
  onSelectPet: (pet: Pet) => void;
}

export const PetCard: React.FC<PetCardProps> = ({
  pet,
  isSaved,
  onToggleSave,
  onSelectPet,
}) => {
  return (
    <div
      onClick={() => onSelectPet(pet)}
      className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        <img
          src={pet.imageUrl}
          alt={pet.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <button
          onClick={(e) => onToggleSave(e, pet.id)}
          aria-label="Simpan hewan favorit"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow hover:scale-110 transition-transform"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-orange-500 text-orange-500' : 'text-gray-400'
            }`}
          />
        </button>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-md bg-orange-500 text-white text-xs font-medium shadow-sm">
            {pet.category}
          </span>
          <span className="px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-xs font-medium shadow-sm">
            {pet.matchPercentage}% Cocok
          </span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-gray-900 text-base">{pet.name}</h3>
            <p className="text-xs text-gray-500 mt-0.5">{pet.breed}</p>
          </div>
          <span className="text-xs font-semibold text-orange-500 shrink-0">
            {pet.age}
          </span>
        </div>

        <div className="flex items-center gap-1.5 mt-3 text-xs text-gray-400">
          <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
          <span className="truncate">{pet.shelterLocation}</span>
        </div>
      </div>
    </div>
  );
};
