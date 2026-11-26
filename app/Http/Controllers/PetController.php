<?php

namespace App\Http\Controllers;

use App\Models\Pet;
use Illuminate\Http\Request;

class PetController extends Controller
{
    // GET /api/pets -> Ambil semua data hewan
    public function index()
    {
        return response()->json([
            'status' => 'success',
            'data'   => Pet::latest()->get(),
        ], 200);
    }

    // POST /api/pets -> Tambah data hewan baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'            => 'required|string|max:100',
            'category'        => 'required|string|max:50',
            'breed'           => 'required|string|max:100',
            'gender'          => 'required|string|max:20',
            'age'             => 'required|string|max:50',
            'matchPercentage' => 'nullable|integer|min:0|max:100',
            'shelterLocation' => 'required|string|max:150',
            'shelterName'     => 'required|string|max:150',
            'story'           => 'required|string',
            'isVaccinated'    => 'boolean',
            'isSterilized'    => 'boolean',
            'stock'           => 'required|integer|min:0',
            'imageUrl'        => 'required|string',
        ]);

        $pet = Pet::create($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'Data hewan berhasil ditambahkan',
            'data'    => $pet,
        ], 201);
    }

    // PUT /api/pets/{pet} -> Perbarui data hewan
    public function update(Request $request, Pet $pet)
    {
        $validated = $request->validate([
            'name'            => 'required|string|max:100',
            'category'        => 'required|string|max:50',
            'breed'           => 'required|string|max:100',
            'gender'          => 'required|string|max:20',
            'age'             => 'required|string|max:50',
            'matchPercentage' => 'nullable|integer|min:0|max:100',
            'shelterLocation' => 'required|string|max:150',
            'shelterName'     => 'required|string|max:150',
            'story'           => 'required|string',
            'isVaccinated'    => 'boolean',
            'isSterilized'    => 'boolean',
            'stock'           => 'required|integer|min:0',
            'imageUrl'        => 'required|string',
        ]);

        $pet->update($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'Data hewan berhasil diperbarui',
            'data'    => $pet,
        ], 200);
    }

    // DELETE /api/pets/{pet} -> Hapus data hewan
    public function destroy(Pet $pet)
    {
        $pet->delete();

        return response()->json([
            'status'  => 'success',
            'message' => 'Data hewan dihapus',
        ], 200);
    }
}