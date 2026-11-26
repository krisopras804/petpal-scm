<?php

namespace Database\Seeders;

use App\Models\Pet;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $pets = [
            [
                'name'            => 'Milo',
                'category'        => 'Anjing',
                'breed'           => 'Golden Retriever',
                'gender'          => 'Jantan',
                'age'             => '1.5 Tahun',
                'matchPercentage' => 95,
                'shelterLocation' => 'Shelter Jakarta Selatan',
                'shelterName'     => 'Shelter Peduli Kasih Tail',
                'story'           => 'Anjing aktif, ramah anak, dan terlatih.',
                'isVaccinated'    => true,
                'isSterilized'    => true,
                'stock'           => 3,
                'imageUrl'        => 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'            => 'Luna',
                'category'        => 'Kucing',
                'breed'           => 'Domestic Short Hair',
                'gender'          => 'Betina',
                'age'             => '8 Bulan',
                'matchPercentage' => 95,
                'shelterLocation' => 'Shelter Bandung Central',
                'shelterName'     => 'Rumah Kucing Bandung',
                'story'           => 'Kucing manja, suka bermain bola benang, dan sudah terbiasa menggunakan litter box.',
                'isVaccinated'    => true,
                'isSterilized'    => false,
                'stock'           => 2,
                'imageUrl'        => 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'            => 'Snowy',
                'category'        => 'Kelinci',
                'breed'           => 'Holland Lop',
                'gender'          => 'Betina',
                'age'             => '6 Bulan',
                'matchPercentage' => 88,
                'shelterLocation' => 'Shelter Yogyakarta',
                'shelterName'     => 'Sahabat Satwa Jogja',
                'story'           => 'Kelinci bertelinga jatuh yang tenang, bersih, dan suka makan sayuran segar.',
                'isVaccinated'    => true,
                'isSterilized'    => false,
                'stock'           => 4,
                'imageUrl'        => 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'            => 'Nemo',
                'category'        => 'Ikan',
                'breed'           => 'Koi Kohaku',
                'gender'          => 'Jantan',
                'age'             => '1 Tahun',
                'matchPercentage' => 85,
                'shelterLocation' => 'Shelter Surabaya Timur',
                'shelterName'     => 'Komunitas Akuatik Nusantara',
                'story'           => 'Ikan hias sehat dengan corak merah putih cerah, cocok untuk kolam taman maupun akuarium besar.',
                'isVaccinated'    => false,
                'isSterilized'    => false,
                'stock'           => 5,
                'imageUrl'        => 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80',
            ],
        ];

        foreach ($pets as $pet) {
            Pet::create($pet);
        }
    }
}