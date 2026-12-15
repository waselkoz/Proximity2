import Link from "next/link";
import Image from "next/image";
import { SERVICES } from "@/data/services";

const columns = [
  {
    title: "Services",
    links: [
      ...SERVICES.map((sv) => ({ label: sv.label, href: "/#services" })),
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How we work", href: "/#process" },
      { label: "Our work", href: "/portfolio" },
      { label: "Start a project", href: "/#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image src="/logo-mark.png" alt="" width={34} height={33} />
              <span className="text-xl font-bold tracking-[-0.02em]">Proximity</span>
            </Link>
            <p className="mt-5 max-w-sm text-white/60 leading-relaxed">
              A software development studio. We plan, design and build mobile apps, websites, online stores, desktop apps and business tools.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <h2 className="text-sm font-semibold text-white/45">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-white/80 hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white/45">Contact</h2>
            <a href="mailto:hello@proximity.agency" className="mt-4 block text-lg font-semibold hover:text-crimson-light transition-colors">
              hello@proximity.agency
            </a>
            <p className="mt-2 text-white/60">Based in London, working with clients worldwide.</p>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/45">
          <span>&copy; {new Date().getFullYear()} Proximity. All rights reserved.</span>
          <a href="#top" className="hover:text-white transition-colors">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
