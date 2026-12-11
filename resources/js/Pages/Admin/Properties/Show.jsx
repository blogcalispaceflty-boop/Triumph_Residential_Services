import React, { useState } from "react";
import { Head, Link } from "@inertiajs/react";
import { Globe, MapPin, Phone, Pencil, ArrowLeft, ArrowUpRight, X, Images } from "lucide-react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Show({ property }) {
    const [previewImage, setPreviewImage] = useState(null);
    const tours = Array.isArray(property.virtual_tours) ? property.virtual_tours : [];

    const statusBadge = (status) => {
        const base = "px-2 py-1 rounded-md text-[11px] font-bold";
        if (status === "Available") return <span className={`${base} bg-primary/10 text-primary`}>{status}</span>;
        if (status === "Maintenance") return <span className={`${base} bg-accent/15 text-accent`}>{status}</span>;
        return <span className={`${base} bg-secondary/15 text-secondary`}>{status}</span>;
    };

    return (
        <AdminLayout>
            <Head title={property.name} />

            <div className="mb-4 flex items-center">
                <Link href={route("admin.properties.index")} className="gap-1.5 text-xs font-semibold text-text hover:text-primary inline-flex items-center transition">
                    <ArrowLeft className="w-4 h-4" /> Back
                </Link>
            </div>

            <div className="bg-background rounded-2xl p-6 border-heading/10 shadow-sm space-y-4 border">
                <div className="flex items-center justify-end">
                    <Link
                        href={route("admin.properties.edit", property.id)}
                        className="gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-bold shadow-md shadow-primary/25 inline-flex items-center transition">
                        <Pencil className="w-4 h-4" /> Edit
                    </Link>
                </div>

                {property.cover_photo && (
                    <img
                        src={`/storage/${property.cover_photo}`}
                        alt={property.name}
                        className="h-64 rounded-xl w-full cursor-pointer object-cover"
                        onClick={() => setPreviewImage(`/storage/${property.cover_photo}`)}
                    />
                )}

                <div className="space-y-2">
                    <h1 className="text-xl font-bold text-heading">{property.name}</h1>
                    <div className="gap-2 text-xs flex items-center">
                        <span className="text-text">Status:</span>
                        {statusBadge(property.status)}
                    </div>

                    {property.starting_rent && (
                        <p className="text-sm text-text">
                            Starting Rent: <strong className="text-heading">${property.starting_rent}</strong>
                        </p>
                    )}

                    {property.neighborhood && (
                        <p className="gap-1 text-sm text-text flex items-center">
                            <MapPin className="w-4 h-4 text-primary" /> {property.neighborhood}
                        </p>
                    )}

                    <p className="gap-1 text-sm text-text flex items-center">
                        <Phone className="w-4 h-4 text-primary" /> {property.leasing_contact}
                    </p>

                    {property.website_url && (
                        <p className="gap-1 text-sm flex items-center">
                            <Globe className="w-4 h-4 text-primary" />
                            <a href={property.website_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                {property.website_url}
                            </a>
                        </p>
                    )}
                </div>

                <div>
                    <h3 className="text-xs font-bold tracking-wider text-text mb-1 uppercase">Description</h3>
                    <p className="text-sm text-heading whitespace-pre-line">{property.description}</p>
                </div>

                {property.amenities && (
                    <div>
                        <h3 className="text-xs font-bold tracking-wider text-text mb-2 uppercase">Amenities</h3>
                        <div className="gap-2 flex flex-wrap">
                            {property.amenities.split(",").map((a, i) => (
                                <span key={i} className="px-2 py-1 rounded-md bg-secondary/10 text-heading text-xs">
                                    {a.trim()}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {tours.length > 0 && (
                    <div>
                        <h3 className="gap-1 text-xs font-bold tracking-wider text-text mb-2 flex items-center uppercase">
                            <Globe className="w-3.5 h-3.5 text-primary" /> Virtual Tours ({tours.length})
                        </h3>
                        <div className="rounded-xl border-heading/10 bg-secondary/5 divide-heading/10 divide-y border">
                            {tours.map((tour, i) => (
                                <div key={i} className="p-3 gap-3 flex items-start justify-between">
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-heading truncate">
                                            {i + 1}. {tour.title || `Tour ${i + 1}`}
                                        </p>
                                        {tour.description && <p className="text-xs text-text/70 mt-0.5 line-clamp-2">{tour.description}</p>}
                                    </div>
                                    {tour.url ? (
                                        <a
                                            href={tour.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs font-semibold text-primary gap-1 inline-flex shrink-0 items-center hover:underline">
                                            Open <ArrowUpRight className="w-3 h-3" />
                                        </a>
                                    ) : (
                                        <span className="text-xs text-text/50 shrink-0">No URL</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {(property.meta_title || property.meta_description || property.meta_keywords) && (
                    <div>
                        <h3 className="gap-1 text-xs font-bold tracking-wider text-text mb-2 flex items-center uppercase">
                            <Globe className="w-3.5 h-3.5 text-primary" /> SEO Information
                        </h3>
                        <div className="space-y-2 rounded-xl bg-secondary/5 p-4">
                            {property.meta_title && (
                                <div>
                                    <p className="text-text/60 text-[11px] uppercase">Meta Title</p>
                                    <p className="text-sm text-heading">{property.meta_title}</p>
                                </div>
                            )}
                            {property.meta_description && (
                                <div>
                                    <p className="text-text/60 text-[11px] uppercase">Meta Description</p>
                                    <p className="text-sm text-heading">{property.meta_description}</p>
                                </div>
                            )}
                            {property.meta_keywords && (
                                <div>
                                    <p className="text-text/60 text-[11px] uppercase">Meta Keywords</p>
                                    <p className="text-sm text-heading">{property.meta_keywords}</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {property.gallery_photos?.length > 0 && (
                    <div>
                        <h3 className="gap-1 text-xs font-bold tracking-wider text-text mb-2 flex items-center uppercase">
                            <Images className="w-3.5 h-3.5 text-primary" /> Gallery ({property.gallery_photos.length})
                        </h3>
                        <div className="sm:grid-cols-3 md:grid-cols-4 gap-2 grid grid-cols-2">
                            {property.gallery_photos.map((path, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => setPreviewImage(`/storage/${path}`)}
                                    className="rounded-lg border-heading/15 h-24 group relative overflow-hidden border">
                                    <img src={`/storage/${path}`} alt={`gallery-${i}`} className="h-full w-full object-cover transition group-hover:scale-105" />
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {previewImage && (
                <div className="inset-0 bg-black/80 p-4 fixed z-[100] flex items-center justify-center" onClick={() => setPreviewImage(null)}>
                    <div className="max-w-4xl relative max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
                        <button type="button" onClick={() => setPreviewImage(null)} className="-top-10 right-0 p-2 rounded-lg bg-white/90 text-heading absolute">
                            <X className="w-5 h-5" />
                        </button>
                        <img src={previewImage} alt="preview" className="rounded-xl h-auto max-h-[90vh] w-full object-contain" />
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
