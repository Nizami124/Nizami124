"use client";

import { useState } from "react";
import { AuthField } from "@/components/auth-field";

export function SignupForm() {
  const [message, setMessage] = useState<string | null>(null);

  return (
    <form
      className="flex w-full flex-col gap-1.5"
      onSubmit={(e) => {
        e.preventDefault();
        setMessage("Qeydiyyat verilənlər bazası qoşulduqdan sonra aktiv olacaq.");
      }}
    >
      <AuthField name="email" label="E-poçt ünvanı" type="email" autoComplete="email" />
      <AuthField name="password" label="Şifrə" type="password" autoComplete="new-password" minLength={6} />
      <AuthField name="fullName" label="Ad və soyad" autoComplete="name" />
      <AuthField name="username" label="İstifadəçi adı" autoComplete="username" />
      <p className="my-2 text-center text-xs leading-4 text-neutral-500">
        Qeydiyyatdan keçməklə Şərtlərimizi və Məxfilik Siyasətimizi qəbul etmiş olursunuz.
      </p>
      <button
        type="submit"
        className="h-8 rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
      >
        Qeydiyyatdan keç
      </button>
      {message && (
        <p role="status" className="mt-3 text-center text-sm text-neutral-600">
          {message}
        </p>
      )}
    </form>
  );
}
