const SOURCE = "https://www.dhakatribune.com/bangladesh/391216/brac-university-receives-duke-of-edinburgh%E2%80%99s";

export function Achievement() {
  return (
    <section className="bg-deep text-white">
      <div className="wrap pt-[clamp(20px,2.6vw,36px)] pb-[clamp(48px,5.6vw,80px)]">
        <h2 className="max-w-[1180px] font-head text-[clamp(28px,3.4vw,46px)] leading-[1.14] font-bold tracking-[-0.006em] text-pretty">
          In 2024–2025, more students took up the Award at BRAC University than anywhere else in the world.
        </h2>
        <p className="mt-4.5 max-w-[680px] text-lg leading-normal text-pretty text-deep-text">
          The University received the Award&apos;s Empowerment trophy for it on 9 September 2025. By then 3,147 of its students
          had taken part.
        </p>
        <p className="mt-2.5 text-note text-deep-text">
          Reported by{" "}
          <a href={SOURCE} className="underline underline-offset-3 hover:text-white">
            Dhaka Tribune
          </a>
          , 11 September 2025.
        </p>
      </div>
    </section>
  );
}
