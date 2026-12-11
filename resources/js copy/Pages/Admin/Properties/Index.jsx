import React from "react";
import { Head, Link, router } from "@inertiajs/react";
import { Building2, Eye, Globe, Pencil, Plus, Trash2 } from "lucide-react";
import AdminLayout from "@/Layouts/AdminLayout";

const cellClass = "border-y border-heading/10 bg-background/60 px-4 py-4";
const pillClass =
    "inline-flex min-h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

const actionColors = {
    create: "border-emerald-200 bg-emerald-100 text-emerald-800 hover:bg-emerald-200",
    website: "border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100",
    view: "border-gray-200 bg-gray-100 text-gray-800 hover:bg-gray-200",
    edit: "border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100",
    delete: "border-red-200 bg-red-50 text-red-800 hover:bg-red-100",
};

function StatusBadge({ status }) {
    const base = "inline-flex whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-bold";

    if (status === "Available") {
        return <span className={`${base} bg-primary/10 text-primary`}>{status}</span>;
    }

    if (status === "Maintenance") {
        return <span className={`${base} bg-accent/15 text-accent`}>{status}</span>;
    }

    return <span className={`${base} bg-secondary/15 text-secondary`}>{status}</span>;
}

export default function Index({ properties }) {
    const destroy = (id) => {
        if (window.confirm("Are you sure you want to delete this property?")) {
            router.delete(route("admin.properties.destroy", id));
        }
    };

    return (
        <AdminLayout>
            <Head title="Properties | ExcelResidential" />

            <div className="rounded-2xl border-heading/10 bg-white shadow-sm overflow-hidden border">
                <div className="gap-3 border-heading/10 px-4 py-4 sm:px-6 flex flex-wrap items-center justify-between border-b">
                    <h2 className="text-sm font-bold text-heading">Properties</h2>

                    <Link href={route("admin.properties.create")} className={`${pillClass} ${actionColors.create} min-h-9 px-4`}>
                        <Plus aria-hidden="true" className="h-4 w-4" />
                        New Property
                    </Link>
                </div>

                <div
                    role="region"
                    aria-label="Properties table"
                    tabIndex={0}
                    className="px-3 focus-visible:outline-primary sm:px-4 overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2">
                    <table className="border-spacing-x-0 border-spacing-y-2 text-sm text-text w-full min-w-[760px] border-separate text-left">
                        <thead>
                            <tr className="font-bold tracking-wide text-white text-[11px] uppercase">
                                <th scope="col" className="rounded-l-lg bg-primary px-4 py-3">
                                    ID
                                </th>
                                <th scope="col" className="bg-primary px-4 py-3">
                                    Name
                                </th>
                                <th scope="col" className="bg-primary px-4 py-3">
                                    Status
                                </th>
                                <th scope="col" className="bg-primary px-4 py-3">
                                    Rent
                                </th>
                                <th scope="col" className="bg-primary px-4 py-3">
                                    City
                                </th>
                                <th scope="col" className="bg-primary px-4 py-3">
                                    Website
                                </th>
                                <th scope="col" className="rounded-r-lg bg-primary px-4 py-3 text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {properties.data.map((property, index) => (
                                <tr key={property.id} className="hover:bg-background cursor-pointer">
                                    <td className={`${cellClass} rounded-l-lg border-l-secondary font-semibold border-l-[3px]`}>{index + 1}</td>

                                    <td className={`${cellClass} font-semibold`}>
                                        <div className="gap-3 flex items-center">
                                            <span className="h-9 w-9 rounded-lg bg-secondary/15 text-primary grid shrink-0 place-items-center">
                                                <Building2 aria-hidden="true" className="h-4 w-4" />
                                            </span>
                                            {property.name}
                                        </div>
                                    </td>

                                    <td className={cellClass}>
                                        <StatusBadge status={property.status} />
                                    </td>

                                    <td className={`${cellClass} whitespace-nowrap`}>{property.starting_rent ? `$${property.starting_rent}` : "—"}</td>

                                    <td className={cellClass}>{property.neighborhood || "—"}</td>

                                    <td className={cellClass}>
                                        {property.website_url ? (
                                            <a href={property.website_url} target="_blank" rel="noopener noreferrer" className={`${pillClass} ${actionColors.website}`}>
                                                <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                                                Visit Website
                                            </a>
                                        ) : (
                                            <span className="text-text/60">—</span>
                                        )}
                                    </td>

                                    <td className={`${cellClass} rounded-r-lg border-heading/10 border-r`}>
                                        <div className="gap-1.5 flex flex-wrap items-center justify-end">
                                            <Link
                                                href={route("admin.properties.show", property.id)}
                                                aria-label={`View ${property.name}`}
                                                className={`${pillClass} ${actionColors.view}`}>
                                                <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                                                View
                                            </Link>

                                            <Link
                                                href={route("admin.properties.edit", property.id)}
                                                aria-label={`Edit ${property.name}`}
                                                className={`${pillClass} ${actionColors.edit}`}>
                                                <Pencil aria-hidden="true" className="h-3.5 w-3.5" />
                                                Edit
                                            </Link>

                                            <button
                                                type="button"
                                                onClick={() => destroy(property.id)}
                                                aria-label={`Delete ${property.name}`}
                                                className={`${pillClass} ${actionColors.delete}`}>
                                                <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {properties.data.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="rounded-lg border-heading/10 bg-secondary/5 px-4 py-10 border text-center">
                                        No properties found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="gap-3 border-heading/10 px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between border-t">
                    {properties.current_page && properties.last_page && (
                        <p className="text-xs text-text">
                            Page {properties.current_page} of {properties.last_page}
                            {properties.total != null && (
                                <>
                                    {" "}
                                    · {properties.total} {properties.total === 1 ? "property" : "properties"}
                                </>
                            )}
                        </p>
                    )}

                    <nav aria-label="Properties pagination" className="gap-1 ml-auto flex flex-wrap items-center">
                        {properties.links.map((link, index) =>
                            link.url ? (
                                <Link
                                    key={index}
                                    href={link.url}
                                    aria-current={link.active ? "page" : undefined}
                                    className={`px-3 py-1.5 text-xs rounded-full border transition ${
                                        link.active ? "border-primary bg-primary text-white" : "border-heading/10 bg-white text-text hover:bg-secondary/10"
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span
                                    key={index}
                                    className="border-heading/10 bg-white px-3 py-1.5 text-xs text-text/60 rounded-full border"
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ),
                        )}
                    </nav>
                </div>
            </div>
        </AdminLayout>
    );
}
