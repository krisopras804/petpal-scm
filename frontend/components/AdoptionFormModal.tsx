import React, { useState } from 'react';
import { X, PawPrint } from 'lucide-react';
import type { HousingType, Pet } from '../types/petpal';

interface AdoptionFormModalProps {
  pet: Pet | null;
  onClose: () => void;
  onSubmitApplication: (data: {
    petName: string;
    applicantName: string;
    phone: string;
    housingType: HousingType;
    reason: string;
  }) => void;
}

export const AdoptionFormModal: React.FC<AdoptionFormModalProps> = ({
  pet,
  onClose,
  onSubmitApplication,
}) => {
  const [applicantName, setApplicantName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [housingType, setHousingType] = useState<HousingType>('Rumah Sendiri');
  const [reason, setReason] = useState<string>('');

  if (!pet) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !phone.trim()) return;

    onSubmitApplication({
      petName: pet.name,
      applicantName: applicantName.trim(),
      phone: phone.trim(),
      housingType,
      reason: reason.trim(),
    });

    setApplicantName('');
    setPhone('');
    setHousingType('Rumah Sendiri');
    setReason('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-gray-900">
            Formulir Adopsi: {pet.name}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Nama Lengkap *
            </label>
            <input
              type="text"
              required
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              placeholder="Sesuai KTP/ID"
              className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Nomor WhatsApp / HP *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0812xxxxxxxx"
              className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Tipe Tempat Tinggal
            </label>
            <select
              value={housingType}
              onChange={(e) => setHousingType(e.target.value as HousingType)}
              className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            >
              <option value="Rumah Sendiri">Rumah Sendiri</option>
              <option value="Apartemen">Apartemen</option>
              <option value="Kos / Kontrakan">Kos / Kontrakan</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Alasan Mengadopsi
            </label>
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Jelaskan pengalaman atau kesiapan Anda merawat hewan ini..."
              className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors mt-2"
          >
            <span>Kirim Formulir Adopsi</span>
            <PawPrint className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
