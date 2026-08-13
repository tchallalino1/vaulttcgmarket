import { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "@/features/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot Password",
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded bg-[#1a1a2e] font-bold text-white text-xl">
            V
          </div>
          <div className="leading-tight">
            <div className="text-2xl font-black tracking-tight text-gray-900">
              VAULT<span className="text-[#dc2626]">TCG</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Market
            </div>
          </div>
        </Link>
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
