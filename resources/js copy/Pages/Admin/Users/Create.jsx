import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";
import { UserPlus } from "lucide-react";
import Form from "./Form";
import toast, { Toaster } from "react-hot-toast";

export default function Create() {
    const [submitting, setSubmitting] = useState(false);
    const [serverErrors, setServerErrors] = useState({});
    const handleSubmit = (data, reset) => {
        setSubmitting(true);
        setServerErrors({});
        const loadingToast = toast.loading("Creating user...");
        router.post(route("admin.users.store"), data, {
            preserveScroll: true,
            onSuccess: () => {
                toast.dismiss(loadingToast);
                toast.success("User created successfully.");
                reset();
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
            <Head title={"Create User"} />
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
                            <UserPlus className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-heading">
                                Create New User
                            </h2>
                            <p className="text-sm text-text/75">
                                Add a new user to the system
                            </p>
                        </div>
                    </div>
                    <div className="p-6 lg:p-8">
                        <Form
                            isEditing={false}
                            onSubmit={handleSubmit}
                            submitting={submitting}
                            serverErrors={serverErrors}
                            submitButtonText="Create User"
                        />
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
