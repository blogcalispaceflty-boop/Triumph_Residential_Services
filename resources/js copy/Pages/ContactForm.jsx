import { useState } from "react";
import { router } from "@inertiajs/react";
import { UserRound, Mail, Phone, House, CalendarDays, MessageSquare, Send, CheckCircle2, Loader2 } from "lucide-react";

const field =
    "w-full min-h-[44px] rounded-xl border border-primary/20 bg-background py-3 pl-10 pr-3 text-sm text-heading placeholder:text-text/70 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60";
function Field({ icon: Icon, error, children }) {
    return (
        <div className="min-w-0">
            <div className="relative">
                <Icon size={16} aria-hidden="true" className="left-3 top-3.5 text-primary/80 pointer-events-none absolute" />
                {children}
            </div>
            {error && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-500 text-heading">
                    {error}
                </p>
            )}
        </div>
    );
}
export default function ContactForm({ interests = [], onSuccess, onSubmit }) {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        const payload = {
            name: data.name,
            email: data.email,
            phone: data.phone || null,
            subject: data.interest || "General Inquiry",
            message: data.message,
            move_in_date: data.moveInDate || null,
        };
        router.post("/contact", payload, {
            preserveScroll: true,
            onSuccess: () => {
                setSubmitted(true);
                form.reset();
                onSuccess?.();
                onSubmit?.(data);
                setTimeout(() => setSubmitted(false), 4000);
            },
            onError: (errs) => {
                setErrors(errs);
            },
            onFinish: () => setLoading(false),
        });
    };
    if (submitted)
        return (
            <div className="rounded-2xl bg-background py-16 flex flex-col items-center justify-center text-center">
                <CheckCircle2 className="mb-4 h-16 w-16 text-primary" />
                <h4 className="font-serif text-2xl font-bold text-heading">Thank you!</h4>
                <p className="mt-2 text-text">Your inquiry has been received. We'll be in touch soon.</p>
            </div>
        );
    if (loading)
        return (
            <div role="status" className="gap-3 rounded-2xl bg-background px-6 flex min-h-[320px] flex-col items-center justify-center text-center">
                <Loader2 aria-hidden="true" className="h-10 w-10 animate-spin text-primary motion-reduce:animate-none" />
                <p className="font-semibold text-heading">Sending your inquiry…</p>
            </div>
        );
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="gap-4 sm:grid-cols-2 grid">
                <Field icon={UserRound} error={errors.name}>
                    <input aria-label="Full name" name="name" required disabled={loading} className={field} placeholder="Full Name *" />
                </Field>
                <Field icon={Mail} error={errors.email}>
                    <input aria-label="Email address" name="email" required type="email" disabled={loading} className={field} placeholder="Email Address *" />
                </Field>
                <Field icon={Phone} error={errors.phone}>
                    <input aria-label="Phone number" name="phone" type="tel" disabled={loading} className={field} placeholder="Phone Number" />
                </Field>
                <Field icon={House} error={errors.subject}>
                    <select aria-label="Inquiry subject" name="interest" disabled={loading} className={field + " pr-8"} defaultValue="">
                        <option value="" disabled>
                            I am interested in...
                        </option>
                        {interests.map((interest) => (
                            <option key={interest} value={interest}>
                                {interest}
                            </option>
                        ))}
                    </select>
                </Field>
            </div>
            <div>
                <label htmlFor="contact-move-date" className="mb-2 text-xs font-semibold text-text block">
                    Preferred Move-In Date (Optional)
                </label>
                <Field icon={CalendarDays} error={errors.move_in_date}>
                    <input id="contact-move-date" aria-label="Preferred move-in date" name="moveInDate" type="date" disabled={loading} className={field} />
                </Field>
            </div>
            <Field icon={MessageSquare} error={errors.message}>
                <textarea aria-label="Message" name="message" rows="4" required disabled={loading} className={field + " resize-none"} placeholder="Your Message *" />
            </Field>
            <button
                type="submit"
                disabled={loading}
                className="gap-2 bg-primary px-6 py-3 text-sm font-semibold text-background shadow-sm hover:bg-heading flex min-h-[46px] w-full items-center justify-center rounded-full transition disabled:cursor-not-allowed disabled:opacity-70">
                {loading ? (
                    <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                    </>
                ) : (
                    <>
                        <Send className="h-4 w-4" />
                        Submit Inquiry
                    </>
                )}
            </button>
        </form>
    );
}
