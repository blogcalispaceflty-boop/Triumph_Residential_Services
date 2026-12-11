<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePropertyRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'                => 'required|string|max:255',
            'status'              => 'required|in:Available,Unavailable,Maintenance',
            'starting_rent'       => 'nullable|numeric|min:0',
            'neighborhood'        => 'nullable|string|max:255',
            'leasing_contact'     => 'required|string|max:255',
            'street_address'      => 'required|string|max:500',
            'description'         => 'required|string',
            'amenities'           => 'nullable|string',
            'website_url'         => 'nullable|url|max:500',
            'cover_photo'         => 'nullable|image|max:5120',
            'gallery_photos'      => 'nullable|array',
            'gallery_photos.*'    => 'image|max:5120',
            // New: allow individual gallery deletion / cover deletion
            'remove_cover'        => 'nullable|boolean',
            'remove_gallery'      => 'nullable|array',
            'remove_gallery.*'    => 'string',
        ];
    }

    public function messages(): array
    {
        return [
            'gallery_photos.*.image' => 'Each gallery file must be an image.',
            'gallery_photos.*.max'   => 'Each image must be ≤ 5MB.',
            'website_url.url'        => 'Website URL must be a valid URL (start with http:// or https://).',
        ];
    }
}