import type { Metadata } from "next";
import Link from "next/link";
import { Landscape } from "@/components/landscape/landscape";
import { Brand } from "@/components/layout/brand";
import { PreviewStrip } from "@/components/layout/preview-strip";
import { ButtonLink } from "@/components/ui/button";
import { ROLES } from "@/data/roles";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PreviewStrip />
      <main id="main" className="flex flex-1 flex-wrap">
        <section className="relative min-h-[440px] min-w-0 flex-[1_1_520px] overflow-hidden bg-day text-day-ink">
          <div className="absolute inset-0">
            <Landscape light="day" view="summit" />
          </div>
          <div className="relative px-[clamp(16px,3vw,40px)] py-5">
            <Brand onSky />
            <h1 className="mt-[clamp(24px,5vw,72px)] max-w-[460px] font-head text-[clamp(32px,3.6vw,48px)] leading-[1.08] font-bold">
              One sign-in.
              <br />
              You see what your role needs.
            </h1>
          </div>
        </section>

        <section className="flex min-w-0 flex-[1_1_480px] flex-col justify-center px-[clamp(16px,4vw,64px)] py-[clamp(28px,4vw,56px)]">
          <div className="mx-auto w-full max-w-[520px]">
            <h2 className="font-head text-[28px] leading-tight font-bold">Use your BRACU account</h2>
            <p className="mt-1.5 mb-5 text-muted">
              There is no new password. Google checks that it is you, and the Award office decides your role.
            </p>
            {/* The real sign-in is the next step. Until then this opens the office view. */}
            <ButtonLink href="/overview" size="large" className="w-full">
              Continue with Google
            </ButtonLink>

            <div className="mt-9 border-t border-line pt-6">
              <h2 className="title-2">For this preview, open any view</h2>
              <ul className="mt-3 flex flex-col gap-3">
                {ROLES.map((role) => (
                  <li key={role.id}>
                    <Link href={role.home} className="card block px-4.5 py-4 hover:bg-blue-wash">
                      <strong className="block font-head text-[19px] font-bold text-blue-ink">{role.name}</strong>
                      <span className="text-muted">{role.sees}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-7 text-note text-muted">
              Design preview by Prachya Biswas, December 2026. Not an official university website, and no real sign-in happens
              here.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
