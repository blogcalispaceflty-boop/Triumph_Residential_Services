// resources/js/Pages/Admin/PublicLinks/Edit.jsx
import React from 'react';
import { Head } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import PublicLinkForm from './PublicLinkForm';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Edit({ publicLink }) {
    return (
        <AdminLayout>
            <Head title={`Edit Public Link: ${publicLink.label}`} />
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-6 flex items-center gap-3">
                    <Pencil className="h-7 w-7 text-primary" />
                    <h1 className="text-2xl font-bold text-heading">
                        Edit Public Link
                    </h1>
                </div>
                <div className="rounded-xl border border-primary/15 bg-white p-4 shadow-sm shadow-primary/5 sm:p-6">
                    <PublicLinkForm publicLink={publicLink}/>
                </div>
            </div>
        </AdminLayout>
    );
}
