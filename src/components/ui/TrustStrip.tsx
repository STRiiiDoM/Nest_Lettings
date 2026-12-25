import Image from "next/image";

const PARTNERS = [
  { name: "UKALA Client Money Protection", src: "/images/partners/ukala.png", width: 200, height: 118 },
  { name: "The Property Redress Scheme", src: "/images/partners/prs.png", width: 350, height: 100 },
  { name: "NRLA member", src: "/images/partners/nrla.png", width: 262, height: 132 },
  { name: "mydeposits tenancy deposit protection", src: "/images/partners/mydeposits.png", width: 326, height: 106 },
];

export function TrustStrip() {
  return (
    <section aria-labelledby="memberships-heading" className="bg-[#fff3e2] text-navy">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[1fr_2.15fr] lg:gap-10 lg:px-12 lg:py-10">
        <div>
          <p className="text-[11px] font-bold tracking-[0.15em] text-[#627367] uppercase">
            Trust &amp; professional standards
          </p>
          <h2 id="memberships-heading" className="mt-3 max-w-[24ch] text-2xl leading-tight font-bold">
            Professional memberships &amp; protection
          </h2>
          <p className="mt-3 text-sm text-navy/75">We are partnered with:</p>
        </div>
        <ul className="grid grid-cols-2 items-center gap-x-6 gap-y-5 sm:grid-cols-4">
          {PARTNERS.map((partner) => (
            <li key={partner.name} className="flex min-w-0 items-center justify-center">
              <Image
                src={partner.src}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className="h-16 w-full object-contain mix-blend-multiply lg:h-20"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
