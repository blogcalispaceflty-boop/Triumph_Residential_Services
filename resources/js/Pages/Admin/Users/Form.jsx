import React, { useState } from "react";
import { useForm } from "@inertiajs/react";
import { Loader2, Eye, EyeOff } from "lucide-react";

export default function Form({
    initialData = {},
    isEditing = false,
    onSubmit,
    submitButtonText = "Create User",
    serverErrors = {},
    submitting = false,
}) {
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] =
        useState(false);
    const { data, setData, reset } = useForm({
        name: initialData.name || "",
        email: initialData.email || "",
        role: initialData.role || "user",
        password: "",
        password_confirmation: "",
    });
    const fields = [
        {
            name: "name",
            label: "Name",
            type: "text",
            placeholder: "Enter full name",
        },
        {
            name: "email",
            label: "Email",
            type: "email",
            placeholder: "Enter email address",
        },
        { name: "role", label: "Role" },
        {
            name: "password",
            label: "Password",
            type: showPassword ? "text" : "password",
            placeholder: isEditing
                ? "Enter new password (optional)"
                : "Enter password",
            toggle: setShowPassword,
            visible: showPassword,
        },
        {
            name: "password_confirmation",
            label: "Confirm Password",
            type: showPasswordConfirmation ? "text" : "password",
            placeholder: "Confirm password",
            toggle: setShowPasswordConfirmation,
            visible: showPasswordConfirmation,
        },
    ];
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                if (!submitting) onSubmit(data, reset);
            }}
            className="space-y-4"
        >
            {fields.map((field) => {
                const error = serverErrors[field.name];
                const required = !field.toggle || !isEditing;
                const inputClass = `h-[42px] w-full rounded-xl border bg-white px-3.5 text-sm text-heading outline-none transition placeholder:text-text/60 focus:ring-2 ${error ? "border-red-500 focus:ring-red-200" : "border-primary/20 focus:border-primary focus:ring-primary/20"}`;
                return (
                    <div key={field.name}>
                        <label
                            htmlFor={field.name}
                            className="mb-1.5 block text-xs font-semibold text-heading"
                        >
                            {field.label}{" "}
                            {required && (
                                <span className="text-primary">*</span>
                            )}
                            {isEditing && field.name === "password" && (
                                <span className="ml-1 font-normal text-text/70">
                                    (Leave blank to keep current)
                                </span>
                            )}
                        </label>
                        <div className="relative">
                            {field.name === "role" ? (
                                <select
                                    id="role"
                                    value={data.role}
                                    onChange={(e) =>
                                        setData("role", e.target.value)
                                    }
                                    className={inputClass}
                                    required
                                    disabled={submitting}
                                >
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                    <option value="HR">HR</option>
                                    <option value="Marketing">Marketing</option>
                                </select>
                            ) : (
                                <input
                                    id={field.name}
                                    type={field.type}
                                    value={data[field.name]}
                                    onChange={(e) =>
                                        setData(field.name, e.target.value)
                                    }
                                    className={`${inputClass} ${field.toggle ? "pr-12" : ""}`}
                                    placeholder={field.placeholder}
                                    required={required}
                                    minLength={
                                        field.name === "password"
                                            ? 8
                                            : undefined
                                    }
                                    autoComplete={
                                        field.toggle
                                            ? "new-password"
                                            : field.name
                                    }
                                    disabled={submitting}
                                    aria-invalid={!!error}
                                />
                            )}
                            {field.toggle && (
                                <button
                                    type="button"
                                    onClick={() => field.toggle((v) => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-text/70 hover:bg-primary/10 hover:text-primary"
                                    aria-label={`${field.visible ? "Hide" : "Show"} ${field.label.toLowerCase()}`}
                                >
                                    {field.visible ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            )}
                        </div>
                        {error && (
                            <p
                                role="alert"
                                className="mt-1 text-xs text-red-700"
                            >
                                {error}
                            </p>
                        )}
                    </div>
                );
            })}
            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-primary/20 pt-4">
                <button
                    type="button"
                    onClick={() => window.history.back()}
                    className="rounded-xl border border-primary/20 bg-white px-4 py-2.5 text-sm font-medium text-heading hover:bg-primary/5"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:opacity-50"
                >
                    {submitting ? (
                        <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        submitButtonText
                    )}
                </button>
            </div>
        </form>
    );
}
