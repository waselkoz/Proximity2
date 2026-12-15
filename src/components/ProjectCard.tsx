import Image from "next/image";
import { SHIMMER_LIGHT } from "@/utils/shimmer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { fill, localPath, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";

// Card linking to the case study: the site in a browser frame with the phone view over it, then tags, title and summary.
export default function ProjectCard({ project, lang, t }: { project: Project; lang: Locale; t: Dict["portfolio"] }) {
  const host = new URL(project.url).hostname.replace(/^www\./, "");
  return (
    <Link href={localPath(lang, `/portfolio/${project.id}`)} className="group block">
      <div className="relative overflow-hidden rounded-3xl bg-mist p-3 pr-[18%] sm:p-5 sm:pr-[18%] transition-colors group-hover:bg-crimson-soft">
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-24px_rgba(10,10,10,0.35)]">
          <div className="flex h-8 items-center gap-1.5 border-b border-line px-4" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="ms-3 truncate text-xs text-body/70">{host}</span>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              src={project.image}
              alt={fill(t.website, { title: project.title })}
              fill
              placeholder={SHIMMER_LIGHT}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
        <div className="absolute bottom-[-6%] right-[4%] w-[24%] rounded-[18px] sm:rounded-[24px] bg-[#111] p-1 sm:p-1.5 shadow-[0_24px_40px_-16px_rgba(10,10,10,0.5)] transition-transform duration-700 ease-out group-hover:-translate-y-2">
          <div className="relative aspect-[9/17] overflow-hidden rounded-[14px] sm:rounded-[19px] bg-white">
            <Image src={project.mobileImage} alt={fill(t.onPhone, { title: project.title })} fill placeholder={SHIMMER_LIGHT} sizes="(min-width: 1024px) 150px, 24vw" className="object-cover object-top" />
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="rounded-full border border-line px-3 py-1 text-sm font-medium text-body">{t}</span>
        ))}
      </div>
      <h3 className="mt-4 flex items-center gap-3 text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em]">
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-line"><Image src={project.logo} alt="" fill sizes="40px" className="object-cover" /></span>
        {project.title}
        <ArrowRight aria-hidden className="h-6 w-6 text-crimson transition-transform group-hover:translate-x-1" />
      </h3>
      <p className="mt-2 max-w-[52ch] text-body leading-relaxed">{project.summary}</p>
      <span className="mt-4 inline-block font-semibold text-crimson">{t.readCase}</span>
    </Link>
  );
}
