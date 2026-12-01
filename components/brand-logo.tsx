export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <h1
      className={`font-brand text-5xl leading-none tracking-wide text-neutral-900 ${className}`}
    >
      Tasgitran
    </h1>
  );
}

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex size-16 items-center justify-center rounded-2xl bg-linear-to-tr from-amber-400 via-rose-500 to-fuchsia-600 ${className}`}
    >
      <span className="font-brand text-4xl leading-none text-white">T</span>
    </div>
  );
}
