import type { Metadata } from "next";
import { BrandLogo } from "@/components/brand-logo";
import { AuthCard, AuthFooter, SwitchCard } from "@/components/auth-shell";
import { SignupForm } from "@/components/signup-form";

export const metadata: Metadata = {
  title: "Qeydiyyat — Tasgitran",
};

export default function SignupPage() {
  return (
    <>
      <main className="flex flex-1 justify-center px-4 pt-8 sm:pt-12">
        <div className="flex w-full max-w-87.5 flex-col gap-2.5">
          <AuthCard>
            <BrandLogo className="mb-3" />
            <p className="mb-5 text-center text-base font-semibold text-neutral-500">
              Dostlarının foto və videolarını görmək üçün qeydiyyatdan keç.
            </p>
            <SignupForm />
          </AuthCard>
          <SwitchCard text="Hesabın var?" linkText="Daxil ol" href="/" />
        </div>
      </main>
      <AuthFooter />
    </>
  );
}
