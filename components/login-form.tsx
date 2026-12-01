"use client";

import { useState } from "react";
import { AuthField } from "@/components/auth-field";

export function LoginForm() {
  const [message, setMessage] = useState<string | null>(null);

  return (
    <form
      className="flex w-full flex-col gap-1.5"
      onSubmit={(e) => {
        e.preventDefault();
        setMessage("Giriş sistemi verilənlər bazası qoşulduqdan sonra aktiv olacaq.");
      }}
    >
      <AuthField name="identifier" label="E-poçt və ya istifadəçi adı" autoComplete="username" />
      <AuthField name="password" label="Şifrə" type="password" autoComplete="current-password" />
      <button
        type="submit"
        className="mt-3 h-8 rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
      >
        Daxil ol
      </button>
      {message && (
        <p role="status" className="mt-3 text-center text-sm text-neutral-600">
          {message}
        </p>
      )}
    </form>
  );
}
