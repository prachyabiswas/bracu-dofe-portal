import { ButtonLink } from "@/components/ui/button";

export function Closing() {
  return (
    <footer className="mt-[clamp(56px,6vw,88px)] bg-deep text-white">
      <div className="wrap pt-11 pb-9">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <p className="font-head text-[clamp(24px,2.4vw,32px)] leading-tight font-bold">
            Already in a group? Your record is waiting.
          </p>
          <ButtonLink href="/sign-in" look="lamp" size="large">
            Sign in
          </ButtonLink>
        </div>
        <div className="mt-9 flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-deep-line pt-5 text-sm text-deep-text">
          <p>Student Life, BRAC University</p>
          <p>
            Design preview by Prachya Biswas, December 2026. Not an official university website. Logos will be added with
            permission.
          </p>
        </div>
      </div>
    </footer>
  );
}
