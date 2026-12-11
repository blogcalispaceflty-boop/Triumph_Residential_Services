<?php

namespace App\Http\Controllers;

use App\Models\Property;
use App\Services\PublicSeo;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class PropertyController extends Controller
{

    public function index(Request $request)
    {
        $search = $this->searchTerm($request->query('search'));
        $query = Property::query();

        if ($search !== '') {
            $pattern = '%' . $search . '%';

            $query->where(function ($query) use ($search, $pattern) {
                $query->where('name', 'like', $pattern)
                    ->orWhere('neighborhood', 'like', $pattern)
                    ->orWhere('street_address', 'like', $pattern)
                    ->orWhereRaw('LOWER(status) = ?', [strtolower($search)]);
            });
        }

        $properties = $query->latest()->orderByDesc('id')->paginate(10);

        if ($search !== '') {
            $properties->appends(['search' => $search]);
        }

        return Inertia::render('Admin/Properties/Index', [
            'properties' => $properties,
            'filters' => ['search' => $search],
        ]);
    }

    private function searchTerm(mixed $value): string
    {
        return is_string($value) ? mb_substr(trim($value), 0, 150) : '';
    }
    public function publicIndex()
    {
        $properties = Property::where('status', 'Available')
            ->latest()
            ->paginate(9);

        return Inertia::render('Properties/Index', [
            'properties' => $properties,
        ]);
    }

    public function publicShow(Property $property)
    {
        return Inertia::render('Properties/Show', [
            'seo' => PublicSeo::metadata(
                $property->meta_title ?: $property->name,
                $property->meta_description ?: $property->description,
                route('properties.show', $property, false),
                $property->cover_photo,
                index: $property->status === 'Available',
            ),
            'property' => $property,
        ]);
    }

    public function virtualTour($id)
    {
        $property = Property::findOrFail($id);

        return Inertia::render('VirtualTour', [
            'seo' => PublicSeo::metadata(
                'Virtual Tour: '.$property->name,
                'Explore '.$property->name.' through an online apartment tour.',
                route('properties.virtual-tour', $property, false),
                $property->cover_photo,
                index: $property->status === 'Available' && ! empty($property->virtual_tours),
            ),
            'property' => $property,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Properties/Create');
    }

    public function store(Request $request)
    {
        $validated = $this->validateProperty($request);

        // Cover
        if ($request->hasFile('cover_photo')) {
            $validated['cover_photo'] = $request->file('cover_photo')
                ->store('properties/covers', 'public');
        } else {
            unset($validated['cover_photo']);
        }

        // Gallery
        if ($request->hasFile('gallery_photos')) {
            $gallery = [];
            foreach ($request->file('gallery_photos') as $file) {
                $gallery[] = $file->store('properties/gallery', 'public');
            }
            $validated['gallery_photos'] = $gallery;
        } else {
            unset($validated['gallery_photos']);
        }

        unset($validated['remove_cover'], $validated['removed_gallery']);

        // Virtual tours
        $validated['virtual_tours'] = $request->has('virtual_tours')
            ? $this->normalizeVirtualTours($request->input('virtual_tours'))
            : [];

        Log::info('Property store virtual_tours', [
            'raw' => $request->input('virtual_tours'),
            'normalized' => $validated['virtual_tours'],
        ]);

        Property::create($validated);

        return redirect()
            ->route('admin.properties.index')
            ->with('success', 'Property created successfully.');
    }

    public function show(Property $property)
    {
        return Inertia::render('Admin/Properties/Show', [
            'property' => $property,
        ]);
    }

    public function edit(Property $property)
    {
        return Inertia::render('Admin/Properties/Edit', [
            'property' => $property,
        ]);
    }

    public function update(Request $request, Property $property)
    {
        $validated = $this->validateProperty($request, $property->id);

        // Cover
        if ($request->hasFile('cover_photo')) {
            if ($property->cover_photo) {
                Storage::disk('public')->delete($property->cover_photo);
            }
            $validated['cover_photo'] = $request->file('cover_photo')
                ->store('properties/covers', 'public');
        } elseif ($request->boolean('remove_cover')) {
            if ($property->cover_photo) {
                Storage::disk('public')->delete($property->cover_photo);
            }
            $validated['cover_photo'] = null;
        } else {
            unset($validated['cover_photo']);
        }

        // Gallery
        $currentGallery = is_array($property->gallery_photos)
            ? $property->gallery_photos
            : [];

        $removed = $request->input('removed_gallery', []);
        if (!is_array($removed)) {
            $removed = [];
        }

        if (!empty($removed)) {
            foreach ($removed as $path) {
                if (in_array($path, $currentGallery, true)) {
                    Storage::disk('public')->delete($path);
                }
            }
            $currentGallery = array_values(
                array_filter($currentGallery, fn($p) => !in_array($p, $removed, true))
            );
        }

        if ($request->hasFile('gallery_photos')) {
            foreach ($request->file('gallery_photos') as $file) {
                $currentGallery[] = $file->store('properties/gallery', 'public');
            }
        }

        if ($request->hasFile('gallery_photos') || !empty($removed)) {
            $validated['gallery_photos'] = $currentGallery;
        } else {
            unset($validated['gallery_photos']);
        }

        unset($validated['remove_cover'], $validated['removed_gallery']);

        // Virtual tours — only update if the key was sent
        if ($request->has('virtual_tours')) {
            $validated['virtual_tours'] = $this->normalizeVirtualTours($request->input('virtual_tours'));
        }

        Log::info('Property update virtual_tours', [
            'raw' => $request->input('virtual_tours'),
            'normalized' => $validated['virtual_tours'] ?? 'NOT_SET',
        ]);

        $property->update($validated);

        return redirect()
            ->route('admin.properties.index')
            ->with('success', 'Property updated successfully.');
    }

    public function destroy(Property $property)
    {
        if ($property->cover_photo) {
            Storage::disk('public')->delete($property->cover_photo);
        }
        if ($property->gallery_photos) {
            foreach ($property->gallery_photos as $file) {
                Storage::disk('public')->delete($file);
            }
        }
        $property->delete();

        return redirect()
            ->route('admin.properties.index')
            ->with('success', 'Property deleted successfully.');
    }

    private function validateProperty(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'name'              => 'required|string|max:255',
            'status'            => 'required|in:Available,Unavailable,Maintenance',
            'starting_rent'     => 'nullable|numeric|min:0',
            'neighborhood'      => 'nullable|string|max:255',
            'leasing_contact'   => 'required|string|max:255',
            'street_address'    => 'required|string|max:500',
            'description'       => 'required|string',
            'amenities'         => 'nullable|string',
            'website_url'       => 'nullable|url|max:500',
            'cover_photo'       => 'nullable|image|max:5120',
            'gallery_photos'    => 'nullable|array',
            'gallery_photos.*'  => 'image|max:5120',
            'removed_gallery'   => 'nullable|array',
            'removed_gallery.*' => 'string',
            'remove_cover'      => 'nullable|boolean',

            'meta_title'        => 'nullable|string|max:70',
            'meta_description'  => 'nullable|string|max:160',
            'meta_keywords'     => 'nullable|string|max:255',

            'virtual_tours'     => 'nullable',
        ], [
            'meta_title.max'       => 'Meta title should not exceed 70 characters.',
            'meta_description.max' => 'Meta description should not exceed 160 characters.',
        ]);
    }

    private function normalizeVirtualTours($input): array
    {
        if (is_array($input)) {
            return array_values(array_filter($input, function ($t) {
                return is_array($t) && (!empty($t['url']) || !empty($t['title']));
            }));
        }

        if (is_string($input)) {
            $trim = trim($input);
            if ($trim === '' || $trim === '[]') {
                return [];
            }
            $decoded = json_decode($trim, true);
            if (is_string($decoded)) {
                $decoded = json_decode($decoded, true);
            }
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                return array_values(array_filter($decoded, function ($t) {
                    return is_array($t) && (!empty($t['url']) || !empty($t['title']));
                }));
            }
        }

        return [];
    }
}

