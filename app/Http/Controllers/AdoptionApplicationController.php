<?php

namespace App\Http\Controllers;

use App\Models\AdoptionApplication;
use App\Models\Pet;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdoptionApplicationController extends Controller
{
    // Tampilkan halaman utama PetPal beserta data hewan & riwayat adopsi
    public function index()
    {
        return Inertia::render('Index', [
            'pets'         => Pet::latest()->get(),
            'applications' => AdoptionApplication::latest()->get(),
        ]);
    }

    // Simpan pengajuan adopsi baru dari modal form React
    public function store(Request $request)
    {
        $validated = $request->validate([
            'petName'       => 'required|string|max:100',
            'applicantName' => 'required|string|max:100',
            'housingType'   => 'required|string|max:50',
            'date'          => 'nullable|string|max:50',
            'status'        => 'nullable|string|max:50',
            'instruction'   => 'nullable|string',
        ]);

        $validated['date'] = $validated['date'] ?? now()->format('d/m/Y');
        $validated['status'] = $validated['status'] ?? 'Tahap Verifikasi';
        $validated['instruction'] = $validated['instruction'] ?? 'Tim shelter sedang meninjau formulir pengajuan Anda.';

        AdoptionApplication::create($validated);

        return redirect()->back()->with('success', 'Pengajuan adopsi berhasil dikirim!');
    }

    // Hapus pengajuan adopsi
    public function destroy(AdoptionApplication $adoptionApplication)
    {
        $adoptionApplication->delete();

        return redirect()->back()->with('success', 'Pengajuan adopsi berhasil dihapus!');
    }
}