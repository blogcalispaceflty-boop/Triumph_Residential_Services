import React, { useState, useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { Building2, Image as ImageIcon, Upload, Save, DollarSign, Phone, MapPin, Globe, ArrowLeft, X, Trash2, Eye } from "lucide-react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        status: "Available",
        starting_rent: "",
        neighborhood: "",
        leasing_contact: "",
        street_address: "",
        description: "",
        amenities: "",
        website_url: "",
        cover_photo: null,
        gallery_photos: [],
        meta_title: "",
        meta_description: "",
        meta_keywords: "",
        virtual_tours: "[]",
    });

    const [metaTitleCount, setMetaTitleCount] = useState(0);
    const [metaDescCount, setMetaDescCount] = useState(0);
    const [virtualTours, setVirtualTours] = useState([]);

    const [coverPreview, setCoverPreview] = useState(null);
    const [galleryPreviews, setGalleryPreviews] = useState([]);
    const [previewImage, setPreviewImage] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    useEffect(() => {
        return () => {
            if (coverPreview) URL.revokeObjectURL(coverPreview);
            galleryPreviews.forEach((g) => URL.revokeObjectURL(g.url));
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleCoverChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (coverPreview) URL.revokeObjectURL(coverPreview);
        setData("cover_photo", file);
        setCoverPreview(URL.createObjectURL(file));
    };

    const handleGalleryChange = (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        const newPreviews = files.map((f) => ({ file: f, url: URL.createObjectURL(f) }));
        const combinedFiles = [...data.gallery_photos, ...files];
        setData("gallery_photos", combinedFiles);
        setGalleryPreviews((prev) => [...prev, ...newPreviews]);
        e.target.value = "";
    };

    const removeCover = () => {
        if (coverPreview) URL.revokeObjectURL(coverPreview);
        setCoverPreview(null);
        setData("cover_photo", null);
        setDeleteTarget(null);
    };

    const removeGalleryAt = (index) => {
        const updatedFiles = data.gallery_photos.filter((_, i) => i !== index);
        const updatedPreviews = galleryPreviews.filter((_, i) => i !== index);
        URL.revokeObjectURL(galleryPreviews[index].url);
        setData("gallery_photos", updatedFiles);
        setGalleryPreviews(updatedPreviews);
        setDeleteTarget(null);
    };

    const submit = (e) => {
        e.preventDefault();
        const payload = JSON.stringify(virtualTours || []);
        setData("virtual_tours", payload);
        post(route("admin.properties.store"), {
            forceFormData: true,
            preserveScroll: true,
            data: {
                ...data,
                virtual_tours: payload,
            },
        });
    };

    const addVirtualTour = () => setVirtualTours((prev) => [...prev, { id: Date.now(), title: "", url: "", description: "" }]);
    const updateVirtualTour = (index, field, value) => setVirtualTours((prev) => prev.map((t, i) => (i === index ? { ...t, [field]: value } : t)));
    const removeVirtualTour = (index) => setVirtualTours((prev) => prev.filter((_, i) => i !== index));

    const goBack = () => window.history.back();

    const inputCls =
        "w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border bg-background text-heading placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary border-heading/15";
    const inputWithIconCls =
        "w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border bg-background text-heading placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary border-heading/15";
    const labelCls = "block text-xs font-semibold text-heading mb-1.5";
    const cardCls = "bg-background rounded-2xl p-6 sm:p-7 border border-heading/10 shadow-sm space-y-5";
    const sectionHeadCls = "flex items-center gap-2 border-b border-heading/10 pb-3";
    const sectionTitleCls = "text-sm font-bold text-heading uppercase tracking-wider";

    return (
        <AdminLayout>
            <Head title="Create Property | Triumph Residential Services" />

            <div className="mb-4 flex items-center">
                <button type="button" onClick={goBack} className="gap-1.5 text-xs font-semibold text-text hover:text-primary inline-flex items-center transition">
                    <ArrowLeft className="w-4 h-4" /> Back
                </button>
            </div>

            <form onSubmit={submit} className="space-y-6" encType="multipart/form-data">
                {/* Basic Info */}
                <div className={cardCls}>
                    <div className={sectionHeadCls}>
                        <Building2 className="w-4 h-4 text-primary" />
                        <h2 className={sectionTitleCls}>Basic Information</h2>
                    </div>

                    <div className="sm:grid-cols-2 gap-4 sm:gap-5 grid grid-cols-1">
                        <div className="sm:col-span-2">
                            <label className={labelCls}>
                                Property Name <span className="text-primary">*</span>
                            </label>
                            <input
                                type="text"
                                required
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                                placeholder="e.g. Sunset Heights Apartments"
                                className={inputCls}
                            />
                            {errors.name && <p className="text-xs text-primary mt-1">{errors.name}</p>}
                        </div>

                        <div>
                            <label className={labelCls}>
                                Status <span className="text-primary">*</span>
                            </label>
                            <select value={data.status} onChange={(e) => setData("status", e.target.value)} className={inputCls}>
                                <option value="Available">Available</option>
                                <option value="Unavailable">Unavailable</option>
                                <option value="Maintenance">Maintenance</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelCls}>Starting Monthly Rent ($)</label>
                            <div className="relative">
                                <DollarSign className="w-4 h-4 text-text/60 left-3 absolute top-1/2 -translate-y-1/2" />
                                <input
                                    type="number"
                                    step="0.01"
                                    value={data.starting_rent}
                                    onChange={(e) => setData("starting_rent", e.target.value)}
                                    placeholder="2200.00"
                                    className={inputWithIconCls}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelCls}>Neighborhood / City</label>
                            <input
                                type="text"
                                value={data.neighborhood}
                                onChange={(e) => setData("neighborhood", e.target.value)}
                                placeholder="e.g. Downtown Los Angeles, CA"
                                className={inputCls}
                            />
                        </div>

                        <div>
                            <label className={labelCls}>
                                Leasing Contact <span className="text-primary">*</span>
                            </label>
                            <div className="relative">
                                <Phone className="w-4 h-4 text-text/60 left-3 absolute top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    required
                                    value={data.leasing_contact}
                                    onChange={(e) => setData("leasing_contact", e.target.value)}
                                    placeholder="(213) 555-0192 or leasing@excel.com"
                                    className={inputWithIconCls}
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-2">
                            <label className={labelCls}>
                                Website URL <span className="text-text/60 font-normal">(optional)</span>
                            </label>
                            <div className="relative">
                                <Globe className="w-4 h-4 text-text/60 left-3 absolute top-1/2 -translate-y-1/2" />
                                <input
                                    type="url"
                                    value={data.website_url}
                                    onChange={(e) => setData("website_url", e.target.value)}
                                    placeholder="https://example.com/property"
                                    className={inputWithIconCls}
                                />
                            </div>
                            {errors.website_url && <p className="text-xs text-primary mt-1">{errors.website_url}</p>}
                        </div>

                        <div className="sm:col-span-2">
                            <label className={labelCls}>
                                Street Address <span className="text-primary">*</span>
                            </label>
                            <div className="relative">
                                <MapPin className="w-4 h-4 text-primary left-3 absolute top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    required
                                    value={data.street_address}
                                    onChange={(e) => setData("street_address", e.target.value)}
                                    placeholder="1250 Grand Ave, Los Angeles, CA 90015"
                                    className={inputWithIconCls}
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-2">
                            <label className={labelCls}>
                                Description <span className="text-primary">*</span>
                            </label>
                            <textarea
                                required
                                rows={4}
                                value={data.description}
                                onChange={(e) => setData("description", e.target.value)}
                                placeholder="Overview of the building, features, resident community..."
                                className={`${inputCls} resize-none`}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className={labelCls}>Amenities (comma-separated)</label>
                            <input
                                type="text"
                                value={data.amenities}
                                onChange={(e) => setData("amenities", e.target.value)}
                                placeholder="e.g. Swimming Pool, Fitness Center, Pet Friendly, Covered Parking"
                                className={inputCls}
                            />
                        </div>
                    </div>
                </div>

                {/* Virtual Tours */}
                <div className={cardCls}>
                    <div className={sectionHeadCls + " justify-between"}>
                        <div className="gap-2 flex items-center">
                            <Globe className="w-4 h-4 text-primary" />
                            <h2 className={sectionTitleCls}>Virtual Tours</h2>
                        </div>
                        <button
                            type="button"
                            onClick={addVirtualTour}
                            className="gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary/90 inline-flex items-center transition">
                            + Add Virtual Tour
                        </button>
                    </div>

                    {virtualTours.length === 0 ? (
                        <div className="py-6 rounded-xl border-heading/15 bg-secondary/5 border-2 border-dashed text-center">
                            <Globe className="w-8 h-8 text-text/40 mb-2 mx-auto" />
                            <p className="text-xs text-text/70">No virtual tours added yet. Click "Add Virtual Tour" to get started.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {virtualTours.map((tour, index) => (
                                <div key={tour.id || index} className="rounded-xl border-heading/15 bg-secondary/5 p-4 space-y-3 border">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-sm font-bold text-heading">Virtual Tour #{index + 1}</h4>
                                        <button type="button" onClick={() => removeVirtualTour(index)} className="text-primary hover:text-primary/80" title="Remove tour">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div>
                                        <label className={labelCls}>
                                            Tour Title <span className="text-primary">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={tour.title}
                                            onChange={(e) => updateVirtualTour(index, "title", e.target.value)}
                                            placeholder="e.g. 360° Exterior View"
                                            className={inputCls}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelCls}>
                                            Tour URL / Embed Code <span className="text-primary">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={tour.url}
                                            onChange={(e) => updateVirtualTour(index, "url", e.target.value)}
                                            placeholder="https://example.com/virtual-tour"
                                            className={inputCls}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Description (optional)</label>
                                        <textarea
                                            rows={2}
                                            value={tour.description}
                                            onChange={(e) => updateVirtualTour(index, "description", e.target.value)}
                                            placeholder="Brief description..."
                                            className={`${inputCls} resize-none`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Photos */}
                <div className={cardCls}>
                    <div className={sectionHeadCls}>
                        <ImageIcon className="w-4 h-4 text-primary" />
                        <h2 className={sectionTitleCls}>Property Photos</h2>
                    </div>

                    <div className="sm:grid-cols-2 gap-6 grid grid-cols-1">
                        <div>
                            <label className="text-xs font-semibold text-heading mb-2 block">Cover Photo</label>
                            {coverPreview ? (
                                <div className="group rounded-xl border-heading/15 h-44 relative overflow-hidden border">
                                    <img src={coverPreview} alt="cover" className="h-full w-full object-cover" />
                                    <div className="inset-0 bg-black/40 gap-2 absolute flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                                        <button
                                            type="button"
                                            onClick={() => setPreviewImage(coverPreview)}
                                            className="p-2 rounded-lg bg-white/90 hover:bg-white text-heading"
                                            title="Preview">
                                            <Eye className="w-4 h-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setDeleteTarget({ type: "cover" })}
                                            className="p-2 rounded-lg bg-white/90 hover:bg-white text-primary"
                                            title="Remove">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <label className="border-heading/15 hover:border-primary rounded-xl h-44 p-4 bg-secondary/5 flex cursor-pointer flex-col items-center justify-center border-2 border-dashed text-center transition">
                                    <input type="file" accept="image/*" className="hidden" onChange={handleCoverChange} />
                                    <Upload className="w-6 h-6 text-text/60 mb-1.5" />
                                    <span className="text-xs font-bold text-heading">Click to upload cover</span>
                                    <span className="text-text/70 mt-0.5 text-[11px]">PNG, JPG, WEBP up to 5MB</span>
                                </label>
                            )}
                            {errors.cover_photo && <p className="text-xs text-primary mt-1">{errors.cover_photo}</p>}
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-heading mb-2 block">Gallery Photos ({galleryPreviews.length})</label>
                            <label className="border-heading/15 hover:border-primary rounded-xl p-4 bg-secondary/5 h-24 mb-3 flex cursor-pointer flex-col items-center justify-center border-2 border-dashed text-center transition">
                                <input type="file" accept="image/*" multiple className="hidden" onChange={handleGalleryChange} />
                                <Upload className="w-5 h-5 text-text/60 mb-1" />
                                <span className="text-xs font-bold text-heading">+ Add Gallery Photos</span>
                                <span className="text-text/70 text-[11px]">Multiple files supported</span>
                            </label>

                            {galleryPreviews.length > 0 && (
                                <div className="gap-2 grid grid-cols-3">
                                    {galleryPreviews.map((g, i) => (
                                        <div key={i} className="group rounded-lg border-heading/15 h-20 relative overflow-hidden border">
                                            <img src={g.url} alt={`gallery-${i}`} className="h-full w-full object-cover" />
                                            <div className="inset-0 bg-black/40 gap-1 absolute flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                                                <button type="button" onClick={() => setPreviewImage(g.url)} className="p-1.5 rounded-md bg-white/90 text-heading" title="Preview">
                                                    <Eye className="w-3 h-3" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setDeleteTarget({ type: "gallery", index: i })}
                                                    className="p-1.5 rounded-md bg-white/90 text-primary"
                                                    title="Remove">
                                                    <Trash2 className="w-3 h-3" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {errors["gallery_photos"] && <p className="text-xs text-primary mt-1">{errors["gallery_photos"]}</p>}
                        </div>
                    </div>
                </div>

                {/* SEO */}
                <div className={cardCls}>
                    <div className={sectionHeadCls}>
                        <Globe className="w-4 h-4 text-primary" />
                        <h2 className={sectionTitleCls}>SEO Settings</h2>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className={labelCls}>
                                Meta Title
                                <span className="text-text/60 font-normal ml-2 text-[11px]">(recommended 50–60 chars)</span>
                            </label>
                            <input
                                type="text"
                                maxLength={70}
                                value={data.meta_title}
                                onChange={(e) => {
                                    setData("meta_title", e.target.value);
                                    setMetaTitleCount(e.target.value.length);
                                }}
                                placeholder="e.g. Sunset Heights Apartments"
                                className={inputCls}
                            />
                            <div className="mt-1 flex justify-between">
                                <span className="text-text/60 text-[11px]">Appears as the title in search results.</span>
                                <span className={`text-[11px] ${metaTitleCount > 60 ? "text-primary" : "text-text/60"}`}>{metaTitleCount}/70</span>
                            </div>
                            {errors.meta_title && <p className="text-xs text-primary mt-1">{errors.meta_title}</p>}
                        </div>

                        <div>
                            <label className={labelCls}>
                                Meta Description
                                <span className="text-text/60 font-normal ml-2 text-[11px]">(recommended 150–160 chars)</span>
                            </label>
                            <textarea
                                rows={3}
                                maxLength={160}
                                value={data.meta_description}
                                onChange={(e) => {
                                    setData("meta_description", e.target.value);
                                    setMetaDescCount(e.target.value.length);
                                }}
                                placeholder="A compelling description..."
                                className={`${inputCls} resize-none`}
                            />
                            <div className="mt-1 flex justify-between">
                                <span className="text-text/60 text-[11px]">Appears below the title in search results.</span>
                                <span className={`text-[11px] ${metaDescCount > 160 ? "text-primary" : metaDescCount > 150 ? "text-accent" : "text-text/60"}`}>
                                    {metaDescCount}/160
                                </span>
                            </div>
                            {errors.meta_description && <p className="text-xs text-primary mt-1">{errors.meta_description}</p>}
                        </div>

                        <div>
                            <label className={labelCls}>Meta Keywords</label>
                            <input
                                type="text"
                                value={data.meta_keywords}
                                onChange={(e) => setData("meta_keywords", e.target.value)}
                                placeholder="apartments, los angeles, pet friendly"
                                className={inputCls}
                            />
                        </div>

                        {(data.meta_title || data.meta_description) && (
                            <div className="rounded-xl border-heading/10 bg-secondary/5 p-4 border">
                                <p className="font-bold text-text/70 tracking-wider mb-2 text-[11px] uppercase">Search Preview</p>
                                <p className="text-blue-600 text-sm font-medium truncate">{data.meta_title || data.name || "Property Title"}</p>
                                <p className="text-green-700 truncate text-[11px]">
                                    {window.location.origin}/properties/{data.name ? data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "property-slug"}
                                </p>
                                <p className="text-text/80 text-xs mt-1 line-clamp-2">{data.meta_description || "A beautiful residential community..."}</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="gap-3 pt-2 flex items-center justify-end">
                    <Link
                        href={route("admin.properties.index")}
                        className="px-5 py-2.5 rounded-xl border-heading/15 text-heading hover:bg-secondary/10 text-xs font-semibold border transition">
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={processing}
                        className="gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-bold shadow-md shadow-primary/25 inline-flex items-center transition active:scale-[0.98] disabled:opacity-50">
                        <Save className="w-4 h-4" />
                        <span>{processing ? "Saving..." : "Save Property"}</span>
                    </button>
                </div>
            </form>

            {previewImage && (
                <div className="inset-0 bg-black/80 p-4 fixed z-[100] flex items-center justify-center" onClick={() => setPreviewImage(null)}>
                    <div className="max-w-4xl relative max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
                        <button type="button" onClick={() => setPreviewImage(null)} className="-top-10 right-0 p-2 rounded-lg bg-white/90 hover:bg-white text-heading absolute">
                            <X className="w-5 h-5" />
                        </button>
                        <img src={previewImage} alt="preview" className="rounded-xl h-auto max-h-[90vh] w-full object-contain" />
                    </div>
                </div>
            )}

            {deleteTarget && (
                <div className="inset-0 bg-black/60 p-4 fixed z-[100] flex items-center justify-center">
                    <div className="bg-background rounded-2xl p-6 max-w-sm border-heading/10 shadow-xl w-full border">
                        <div className="gap-3 mb-3 flex items-center">
                            <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-full">
                                <Trash2 className="w-5 h-5 text-primary" />
                            </div>
                            <h3 className="text-base font-bold text-heading">Remove Image?</h3>
                        </div>
                        <p className="text-sm text-text mb-5">
                            {deleteTarget.type === "cover" ? "Are you sure you want to remove the cover photo?" : "Are you sure you want to remove this gallery photo?"}
                        </p>
                        <div className="gap-2 flex items-center justify-end">
                            <button
                                type="button"
                                onClick={() => setDeleteTarget(null)}
                                className="px-4 py-2 rounded-lg border-heading/15 text-heading text-xs font-semibold hover:bg-secondary/10 border transition">
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    if (deleteTarget.type === "cover") removeCover();
                                    else removeGalleryAt(deleteTarget.index);
                                }}
                                className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary/90 transition">
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
