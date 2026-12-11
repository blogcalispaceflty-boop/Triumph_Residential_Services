import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";
import { Pencil } from "lucide-react";
import Form from "./Form";
import toast, { Toaster } from "react-hot-toast";

export default function Edit({ user }) {
    const [submitting, setSubmitting] = useState(false);
    const [serverErrors, setServerErrors] = useState({});
    const handleSubmit = (data, reset) => {
        setSubmitting(true);
        setServerErrors({});
        const loadingToast = toast.loading("Updating user...");
        router.put(route("admin.users.update", user.id), data, {
            preserveScroll: true,
            onSuccess: () => {
                toast.dismiss(loadingToast);
                toast.success("User updated successfully.");
            },
            onError: (errors) => {
                toast.dismiss(loadingToast);
                setServerErrors(errors);
                Object.values(errors).forEach((error) => toast.error(error));
            },
            onFinish: () => {
                setSubmitting(false);
                toast.dismiss(loadingToast);
            },
        });
    };
    return (
        <AdminLayout>
            <Head title={`Edit User - ${user.name}`} />
            <Toaster
                position="top-right"
                reverseOrder={false}
                toastOptions={{
                    className: "!bg-white !text-heading",
                    success: { className: "!bg-green-50 !text-green-800" },
                    error: { className: "!bg-red-50 !text-red-800" },
                }}
            />
            <div className="mx-auto max-w-2xl">
                <div className="overflow-hidden rounded-2xl border border-primary/20 bg-white/80 shadow-sm">
                    <div className="flex items-center gap-3 border-b border-primary/10 bg-primary/5 px-6 py-5">
                        <div className="rounded-xl bg-primary/10 p-3 text-primary">
                            <Pencil className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-heading">
                                Edit User
                            </h2>
                            <p className="text-sm text-text/75">
                                Update user information
                            </p>
                        </div>
                    </div>
                    <div className="p-6 lg:p-8">
                        <Form
                            initialData={user}
                            isEditing={true}
                            onSubmit={handleSubmit}
                            submitting={submitting}
                            serverErrors={serverErrors}
                            submitButtonText="Update User"
                        />
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
