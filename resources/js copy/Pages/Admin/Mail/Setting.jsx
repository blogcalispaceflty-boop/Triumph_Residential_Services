import React, { useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";
import { Mail, Plus, Trash2, Save, Loader2, CheckCircle2, AlertCircle, Power, Users } from "lucide-react";

export default function MailSetting({ setting }) {
    const { data, setData, patch, processing, errors, recentlySuccessful } = useForm({
        status: setting?.status ?? true,
        send_mails: setting?.send_mails ?? [],
    });
    const [newEmail, setNewEmail] = useState("");
    const [emailError, setEmailError] = useState("");
    const enabled = data.status === true || Number(data.status) === 1;

    const addEmail = (e) => {
        e.preventDefault();
        const email = newEmail.trim().toLowerCase();
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            setEmailError("Enter a valid email address.");
            return;
        }
        if (data.send_mails.some((x) => x.toLowerCase() === email)) {
            setEmailError("This email is already added.");
            return;
        }
        setData("send_mails", [...data.send_mails, email]);
        setNewEmail("");
        setEmailError("");
    };
    const removeEmail = (email) => setData("send_mails", data.send_mails.filter((x) => x !== email));
    const submit = (e) => {
        e.preventDefault();
        if (newEmail.trim()) {
            setEmailError("Add or clear the pending email before saving.");
            return;
        }
        patch(route("admin.mail-settings.update"), { preserveScroll: true });
    };

    return (
        <AdminLayout>
            <Head title="Mail Settings" />
            <div className="mx-auto space-y-5 text-text">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">Communication</p>
                        <h1 className="mt-1 text-2xl font-bold text-heading">Mail Settings</h1>
                        <p className="mt-1 text-sm text-text/75">Control outgoing mail delivery and admin notification recipients.</p>
                    </div>
                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${enabled ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
                        <Power className="h-4 w-4" /> {enabled ? "Delivery enabled" : "Delivery disabled"}
                    </span>
                </div>
                {recentlySuccessful && (
                    <div role="status" className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                        <CheckCircle2 className="h-5 w-5 shrink-0" /> Settings saved successfully.
                    </div>
                )}
                <form onSubmit={submit} className="space-y-5">
                    <div className="overflow-hidden rounded-2xl border border-primary/20 bg-white/80 shadow-sm">
                        <div className="flex items-center gap-3 border-b border-primary/10 bg-primary/5 px-5 py-4">
                            <div className="rounded-xl bg-primary/10 p-3 text-primary"><Power className="h-5 w-5" /></div>
                            <div><h2 className="text-sm font-semibold text-heading">Mail Sending</h2><p className="text-xs text-text/75">Manage outgoing delivery</p></div>
                        </div>
                        <div className="flex items-center justify-between gap-4 p-5">
                            <div><p className="text-sm font-medium text-heading">Enable email delivery</p><p className="mt-1 text-xs leading-relaxed text-text/75">When off, mails are not delivered but attempts are still logged.</p></div>
                            <button type="button" role="switch" aria-label="Enable email delivery" aria-checked={enabled} disabled={processing} onClick={() => setData("status", !enabled)} className={`relative inline-flex h-9 w-16 shrink-0 items-center rounded-full transition focus-visible:outline focus-visible:outline-primary disabled:opacity-60 ${enabled ? "bg-green-700" : "bg-black/25"}`}>
                                <span className={`h-7 w-7 rounded-full bg-white shadow transition-transform ${enabled ? "translate-x-8" : "translate-x-1"}`} />
                            </button>
                        </div>
                        {errors.status && <p role="alert" className="px-5 pb-4 text-xs text-red-700">{errors.status}</p>}
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-primary/20 bg-white/80 shadow-sm">
                        <div className="flex items-center justify-between gap-3 border-b border-primary/10 bg-primary/5 px-5 py-4">
                            <div className="flex items-center gap-3"><div className="rounded-xl bg-primary/10 p-3 text-primary"><Users className="h-5 w-5" /></div><div><h2 className="text-sm font-semibold text-heading">Admin Recipients</h2><p className="text-xs text-text/75">Notification email addresses</p></div></div>
                            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-heading">{data.send_mails.length}</span>
                        </div>
                        <div className="p-5">
                            <label htmlFor="recipient-email" className="mb-2 block text-xs font-semibold text-heading">Email address</label>
                            <div className="flex flex-col gap-2 sm:flex-row">
                                <input id="recipient-email" type="email" value={newEmail} disabled={processing} onChange={(e) => { setNewEmail(e.target.value); setEmailError(""); }} onKeyDown={(e) => { if (e.key === "Enter") addEmail(e); }} placeholder="admin@example.com" className="h-11 min-w-0 flex-1 rounded-xl border border-primary/20 bg-white px-3 text-sm text-heading placeholder:text-text/60 focus:border-primary focus:ring-primary/20" />
                                <button type="button" onClick={addEmail} disabled={processing} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-white transition hover:bg-primary/90 disabled:opacity-60"><Plus className="h-4 w-4" /> Add recipient</button>
                            </div>
                            {emailError && <p role="alert" className="mt-2 flex items-center gap-1 text-xs text-red-700"><AlertCircle className="h-4 w-4" />{emailError}</p>}
                            <div className="mt-4 space-y-2">
                                {data.send_mails.length === 0 && <div className="rounded-xl border border-dashed border-primary/20 bg-background/60 p-6 text-center"><Mail className="mx-auto mb-2 h-7 w-7 text-primary" /><p className="text-sm text-heading">No recipients yet</p><p className="mt-1 text-xs text-text/75">Add an email address to get started.</p></div>}
                                {data.send_mails.map((email, index) => (
                                    <div key={email} className="rounded-xl border border-primary/15 bg-background/60 px-3 py-3">
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex min-w-0 items-center gap-3"><span className="rounded-lg bg-primary/10 p-2 text-primary"><Mail className="h-4 w-4" /></span><span className="break-all text-sm font-medium text-heading">{email}</span></div>
                                            <button type="button" disabled={processing} aria-label={`Remove ${email}`} onClick={() => removeEmail(email)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-700 transition hover:bg-red-100 disabled:opacity-60"><Trash2 className="h-4 w-4" /></button>
                                        </div>
                                        {errors[`send_mails.${index}`] && <p role="alert" className="mt-2 text-xs text-red-700">{errors[`send_mails.${index}`]}</p>}
                                    </div>
                                ))}
                            </div>
                            {errors.send_mails && <p role="alert" className="mt-2 text-xs text-red-700">{errors.send_mails}</p>}
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 rounded-2xl border border-primary/20 bg-white/80 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-text/75">Save your changes to apply mail delivery settings.</p>
                        <button type="submit" disabled={processing} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:opacity-60">
                            {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{processing ? "Saving..." : "Save Settings"}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
