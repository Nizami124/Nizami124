import Link from "next/link";

export function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-col items-center border-neutral-300 bg-white px-10 pt-10 pb-6 sm:border">
      {children}
    </div>
  );
}

export function SwitchCard({
  text,
  linkText,
  href,
}: {
  text: string;
  linkText: string;
  href: string;
}) {
  return (
    <div className="w-full border-neutral-300 bg-white py-5 text-center text-sm sm:border">
      {text}{" "}
      <Link href={href} className="font-semibold text-brand hover:text-brand-hover">
        {linkText}
      </Link>
    </div>
  );
}

export function OrDivider() {
  return (
    <div className="my-4 flex w-full items-center gap-4" role="separator">
      <span className="h-px flex-1 bg-neutral-300" />
      <span className="text-[13px] font-semibold text-neutral-500">VƏ YA</span>
      <span className="h-px flex-1 bg-neutral-300" />
    </div>
  );
}

export function AuthFooter() {
  const links = ["Haqqımızda", "Kömək", "Məxfilik", "Şərtlər", "Dil: Azərbaycan"];
  return (
    <footer className="mt-auto flex flex-col items-center gap-3 px-4 py-8 text-xs text-neutral-500">
      <nav aria-label="Alt menyu">
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          {links.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </nav>
      <p>© 2026 Tasgitran</p>
    </footer>
  );
}
