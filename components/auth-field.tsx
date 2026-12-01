"use client";

import { useId, useState } from "react";

type AuthFieldProps = {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  minLength?: number;
};

export function AuthField({
  name,
  label,
  type = "text",
  autoComplete,
  minLength,
}: AuthFieldProps) {
  const id = useId();
  const [value, setValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const filled = value.length > 0;

  return (
    <div className="relative flex items-center rounded-sm border border-neutral-300 bg-neutral-50 focus-within:border-neutral-400">
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-2 origin-left text-neutral-500 transition-all ${
          filled ? "top-1 text-[10px]" : "top-1/2 -translate-y-1/2 text-xs"
        }`}
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={isPassword && showPassword ? "text" : type}
        autoComplete={autoComplete}
        minLength={minLength}
        required
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`h-9.5 w-full bg-transparent px-2 text-xs outline-none ${
          filled ? "pt-3.5" : ""
        }`}
      />
      {isPassword && filled && (
        <button
          type="button"
          onClick={() => setShowPassword((s) => !s)}
          className="px-2 text-sm font-semibold text-neutral-800"
        >
          {showPassword ? "Gizlət" : "Göstər"}
        </button>
      )}
    </div>
  );
}
