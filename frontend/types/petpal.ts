export type PetCategory = 'Anjing' | 'Kucing' | 'Kelinci' | 'Ikan';
export type PetGender = 'Jantan' | 'Betina';
export type HousingType = 'Rumah Sendiri' | 'Apartemen' | 'Kos / Kontrakan';
export type ApplicationStatus = 'Tahap Verifikasi' | 'Jadwal Wawancara' | 'Disetujui';
export type TabMenu = 'overview' | 'explore' | 'saved' | 'status';

export interface Pet {
  id: string;
  name: string;
  category: PetCategory;
  breed: string;
  gender: PetGender;
  age: string;
  matchPercentage: number;
  shelterLocation: string;
  shelterName: string;
  story: string;
  isVaccinated: boolean;
  isSterilized: boolean;
  stock: number;
  imageUrl: string;
}

export interface AdoptionApplication {
  id: string;
  petName: string;
  applicantName: string;
  housingType: HousingType;
  date: string;
  status: ApplicationStatus;
  instruction?: string;
}