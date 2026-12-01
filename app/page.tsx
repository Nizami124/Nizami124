import Image from "next/image";
import { BrandLogo } from "@/components/brand-logo";
import { AuthCard, AuthFooter, OrDivider, SwitchCard } from "@/components/auth-shell";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <>
      <main className="flex flex-1 items-center justify-center gap-8 px-4 pt-8 sm:pt-12">
        <div className="relative hidden h-145 w-95 shrink-0 md:block">
          <Image
            src="/images/phone-preview.png"
            alt="Tasgitran tətbiqinin telefonda görünüşü"
            fill
            priority
            sizes="380px"
            className="object-contain"
          />
        </div>
        <div className="flex w-full max-w-87.5 flex-col gap-2.5">
          <AuthCard>
            <BrandLogo className="mb-8" />
            <LoginForm />
            <OrDivider />
            <a href="#" className="text-xs text-neutral-800 hover:underline">
              Şifrəni unutmusan?
            </a>
          </AuthCard>
          <SwitchCard text="Hesabın yoxdur?" linkText="Qeydiyyatdan keç" href="/signup" />
        </div>
      </main>
      <AuthFooter />
    </>
  );
}
