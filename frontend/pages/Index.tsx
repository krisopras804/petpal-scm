import React, { useState, useMemo } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import {
  PawPrint,
  Search,
  Heart,
  ClipboardList,
  Trash2,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import type {
  AdoptionApplication,
  ApplicationStatus,
  HousingType,
  Pet,
  PetCategory,
  PetGender,
  TabMenu,
} from '../types/petpal';
import { Sidebar } from '../components/Sidebar';
import { PetCard } from '../components/PetCard';
import { PetDetailModal } from '../components/PetDetailModal';
import { AdoptionFormModal } from '../components/AdoptionFormModal';

interface IndexProps {
  pets: Pet[];
  applications: AdoptionApplication[];
}

export default function Index({ pets = [], applications = [] }: IndexProps) {
  const { flash } = usePage<{ flash?: { success?: string; error?: string } }>().props;

  // Normalisasi ID & boolean dari database agar sesuai tipe TypeScript frontend
  const normalizedPets = useMemo<Pet[]>(
    () =>
      pets.map((pet) => ({
        ...pet,
        id: String(pet.id),
        isVaccinated: Boolean(pet.isVaccinated),
        isSterilized: Boolean(pet.isSterilized),
      })),
    [pets]
  );

  const normalizedApplications = useMemo<AdoptionApplication[]>(
    () =>
      applications.map((app) => ({
        ...app,
        id: String(app.id),
      })),
    [applications]
  );

  const [activeTab, setActiveTab] = useState<TabMenu>('overview');
  const [savedIds, setSavedIds] = useState<string[]>(['1']);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | PetCategory>('Semua');
  const [selectedGender, setSelectedGender] = useState<'Semua Gender' | PetGender>('Semua Gender');

  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [adoptingPet, setAdoptingPet] = useState<Pet | null>(null);

  const handleToggleSave = (e: React.MouseEvent, petId: string) => {
    e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(petId) ? prev.filter((id) => id !== petId) : [...prev, petId]
    );
  };

  const filteredPets = useMemo(() => {
    return normalizedPets.filter((pet) => {
      const matchesQuery =
        pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pet.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pet.shelterLocation.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'Semua' || pet.category === selectedCategory;

      const matchesGender =
        selectedGender === 'Semua Gender' || pet.gender === selectedGender;

      return matchesQuery && matchesCategory && matchesGender;
    });
  }, [normalizedPets, searchQuery, selectedCategory, selectedGender]);

  const savedPets = useMemo(
    () => normalizedPets.filter((pet) => savedIds.includes(pet.id)),
    [normalizedPets, savedIds]
  );

  // Kirim pengajuan adopsi ke Laravel menggunakan router.post() Inertia
  const handleSubmitApplication = (data: {
    petName: string;
    applicantName: string;
    phone: string;
    housingType: HousingType;
    reason: string;
  }) => {
    const today = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    router.post(
      '/adoptions',
      {
        petName: data.petName,
        applicantName: data.applicantName,
        housingType: data.housingType,
        date: today,
        status: 'Tahap Verifikasi',
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          setAdoptingPet(null);
          setActiveTab('status');
        },
      }
    );
  };

  // 1. TAMBAHAN BARU: Ubah status menjadi Terverifikasi menggunakan router.put()
  const handleVerifyApplication = (id: string) => {
    router.put(
      `/adoptions/${id}`,
      {
        status: 'Terverifikasi',
        instruction: 'Pengajuan adopsi Anda telah terverifikasi oleh tim shelter.',
      },
      {
        preserveScroll: true,
      }
    );
  };

  // Hapus pengajuan adopsi menggunakan router.delete() Inertia
  const handleDeleteApplication = (id: string) => {
    if (confirm('Yakin ingin menghapus pengajuan adopsi ini?')) {
      router.delete(`/adoptions/${id}`, {
        preserveScroll: true,
      });
    }
  };

  // 2. TAMBAHAN BARU: Warna badge hijau untuk status 'Terverifikasi'
  const getStatusBadgeStyle = (status: ApplicationStatus) => {
    switch (status) {
      case 'Terverifikasi':
      case 'Disetujui':
        return 'bg-emerald-50 text-emerald-600';
      case 'Jadwal Wawancara':
        return 'bg-blue-50 text-blue-600';
      case 'Tahap Verifikasi':
        return 'bg-amber-50 text-amber-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const categories: ('Semua' | PetCategory)[] = [
    'Semua',
    'Anjing',
    'Kucing',
    'Kelinci',
    'Ikan',
  ];

  return (
    <>
      <Head title="PetPal - Platform Adopsi Hewan" />

      <div className="flex min-h-screen bg-gray-50/60 text-gray-800 font-sans">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          savedCount={savedPets.length}
          statusCount={normalizedApplications.length}
          userName="Krisopras"
        />

        <main className="flex-1 p-6 md:p-8 max-w-6xl">
          {/* Notifikasi Flash Message dari Laravel */}
          {flash?.success && (
            <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-700 flex items-center gap-2 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{flash.success}</span>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-orange-500 text-white rounded-2xl p-5 shadow-sm">
                  <p className="text-2xl font-bold">{normalizedPets.length} Hewan</p>
                  <p className="text-xs text-orange-100 mt-1">Siap Diadopsi</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                  <p className="text-2xl font-bold text-gray-900">12 Shelter</p>
                  <p className="text-xs text-gray-400 mt-1">Mitra Terpercaya</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                  <p className="text-2xl font-bold text-gray-900">34 Adopsi</p>
                  <p className="text-xs text-gray-400 mt-1">Berhasil Bulan Ini</p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <PawPrint className="w-4 h-4 text-gray-700" />
                    <h2 className="font-bold text-gray-900 text-base">
                      Hewan Siap Diadopsi
                    </h2>
                  </div>
                  <button
                    onClick={() => setActiveTab('explore')}
                    className="text-xs font-semibold text-orange-500 hover:text-orange-600 flex items-center gap-1"
                  >
                    <span>Lihat Semua & Filter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {normalizedPets.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {normalizedPets.map((pet) => (
                      <PetCard
                        key={pet.id}
                        pet={pet}
                        isSaved={savedIds.includes(pet.id)}
                        onToggleSave={handleToggleSave}
                        onSelectPet={setSelectedPet}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-sm text-gray-400">
                    Belum ada data hewan di database. Jalankan <code>php artisan db:seed</code> terlebih dahulu.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'explore' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-blue-600" />
                <h2 className="font-bold text-gray-900 text-base">Cari & Filter Hewan</h2>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama, ras, atau lokasi shelter..."
                  className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      selectedCategory === cat
                        ? 'bg-orange-500 text-white shadow-sm'
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}

                <select
                  value={selectedGender}
                  onChange={(e) =>
                    setSelectedGender(e.target.value as 'Semua Gender' | PetGender)
                  }
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white text-gray-700 border border-gray-200 focus:outline-none"
                >
                  <option value="Semua Gender">Semua Gender</option>
                  <option value="Jantan">Jantan</option>
                  <option value="Betina">Betina</option>
                </select>
              </div>

              {filteredPets.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredPets.map((pet) => (
                    <PetCard
                      key={pet.id}
                      pet={pet}
                      isSaved={savedIds.includes(pet.id)}
                      onToggleSave={handleToggleSave}
                      onSelectPet={setSelectedPet}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-sm text-gray-400">
                  Tidak ada hewan yang sesuai dengan filter pencarian.
                </div>
              )}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
                <h2 className="font-bold text-gray-900 text-base">Hewan Favorit Saya</h2>
              </div>

              {savedPets.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {savedPets.map((pet) => (
                    <PetCard
                      key={pet.id}
                      pet={pet}
                      isSaved={true}
                      onToggleSave={handleToggleSave}
                      onSelectPet={setSelectedPet}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-sm text-gray-400">
                  Belum ada hewan yang disimpan ke daftar favorit.
                </div>
              )}
            </div>
          )}

          {activeTab === 'status' && (
            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-orange-500" />
                <h2 className="font-bold text-gray-900 text-base">
                  Status Pengajuan Adopsi
                </h2>
              </div>

              {normalizedApplications.length > 0 ? (
                <div className="space-y-4">
                  {normalizedApplications.map((app) => (
                    <div
                      key={app.id}
                      className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-gray-900 text-sm">{app.petName}</h3>
                          <p className="text-xs text-gray-500 mt-1">
                            Pemohon: {app.applicantName} • {app.housingType}
                          </p>
                          <p className="text-[11px] text-gray-400 mt-1">{app.date}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeStyle(
                              app.status
                            )}`}
                          >
                            {app.status}
                          </span>

                          {/* 3. TAMBAHAN BARU: Tombol Verifikasi */}
                          {app.status !== 'Terverifikasi' && (
                            <button
                              onClick={() => handleVerifyApplication(app.id)}
                              className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors"
                            >
                              Verifikasi
                            </button>
                          )}

                          <button
                            onClick={() => handleDeleteApplication(app.id)}
                            title="Hapus pengajuan"
                            className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {app.instruction && (
                        <div className="mt-4 px-4 py-2.5 bg-blue-50/70 border border-blue-100 rounded-xl flex items-center gap-2 text-xs text-blue-700">
                          <MessageSquare className="w-4 h-4 text-blue-500 shrink-0" />
                          <span>
                            <strong>Instruksi:</strong> {app.instruction}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-sm text-gray-400">
                  Belum ada pengajuan adopsi yang dikirim.
                </div>
              )}
            </div>
          )}
        </main>

        <PetDetailModal
          pet={selectedPet}
          onClose={() => setSelectedPet(null)}
          onProceedAdopt={(pet) => {
            setSelectedPet(null);
            setAdoptingPet(pet);
          }}
        />

        <AdoptionFormModal
          pet={adoptingPet}
          onClose={() => setAdoptingPet(null)}
          onSubmitApplication={handleSubmitApplication}
        />
      </div>
    </>
  );
}