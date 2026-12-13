import { getPublications } from "@/app/db/publications";
import Image from "next/image";
import type { ReactNode } from "react";

type Theme = {
  title: string;
  description: string;
  homeDescription?: string; // shorter text for the home page
  ongoing: ReactNode;
  papers: { slug: string; label: string; venue: string; href?: string; image?: string }[];
};

const demoLink =
  "underline underline-offset-2 transition-colors hover:text-emerald-800 dark:hover:text-emerald-300";

const THEMES: Theme[] = [
  {
    title: "Evaluating models of individual mobility",
    description:
      "LLM models of travelers' attitudes guided by behavioral theory (SAPA), and a benchmark that tests what LLMs know about one person's movement (GAUGE).",
    ongoing:
      "an LLM agent for each resident in Hurricane Ian GPS data, fine-tuned on that resident's own record and tested against the resident's recorded movement.",
    papers: [
      { slug: "gauge", label: "GAUGE", venue: "UMFM @ SIGSPATIAL 2026" },
      { slug: "sapa", label: "SAPA", venue: "Preprint" },
    ],
  },
  {
    title: "Inferring behavior from location data",
    description:
      "Tools that measure what people do from GPS records (GHOST, GeoAI-Act, EMBER), and studies of how people move before, during and after disasters.",
    ongoing:
      "how everyday movement before a hazard relates to what people do in it, across wildfires and hurricanes.",
    papers: [
      { slug: "look-both-ways", label: "Look Both Ways", venue: "HuMob @ SIGSPATIAL 2026" },
      { slug: "geoai-act", label: "GeoAI-Act", venue: "GeoAI @ SIGSPATIAL 2026" },
      { slug: "ghost-trb", label: "GHOST", venue: "TRB 2026" },
    ],
  },
  {
    title: "Agents that negotiate and decide for people",
    description:
      "LLM agents that negotiate for the members of a household (PEMAND) or decide for one person with a guarantee on how often its committed choices are wrong (PROXY). BEACON, a geospatial agent, writes and runs its own disaster-risk analysis and asks a person about the choices that depend on values.",
    homeDescription:
      "LLM agents that negotiate for the members of a household (PEMAND), decide for one person with a statistical guarantee (PROXY) and analyze disaster risk (BEACON).",
    ongoing: (
      <>
        PROXY, a delegate that commits to a choice or defers with a shortlist (
        <a
          href="https://mustafasameen.github.io/proxy-demo/"
          target="_blank"
          rel="noopener noreferrer"
          className={demoLink}
        >
          demo
        </a>
        ).
      </>
    ),
    papers: [
      { slug: "pemant", label: "PEMAND", venue: "TRB 2027" },
      {
        slug: "proxy-demo",
        label: "PROXY",
        venue: "Interactive demo",
        href: "https://mustafasameen.github.io/proxy-demo/",
        image: "/images/projects/proxy.webp",
      },
      {
        slug: "beacon",
        label: "BEACON",
        venue: "Code",
        href: "https://github.com/mustafasameen/beacon",
        image: "/images/projects/beacon.webp",
      },
    ],
  },
];

function PaperChip({
  label,
  venue,
  href,
  image,
}: {
  label: string;
  venue: string;
  href: string;
  image?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("/publications") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="group flex items-center gap-2.5"
    >
      {image ? (
        <span className="block w-14 shrink-0 rounded-md border border-zinc-200 bg-white p-1 transition-colors group-hover:border-emerald-300 dark:border-zinc-800 dark:group-hover:border-emerald-700/70">
          <Image
            src={image}
            alt=""
            width={960}
            height={480}
            sizes="56px"
            className="aspect-[2/1] h-auto w-full object-contain dark:brightness-[0.9]"
          />
        </span>
      ) : (
        // Keeps a chip without a picture aligned with the chips that have one.
        <span aria-hidden="true" className="block w-14 shrink-0" />
      )}
      <span className="min-w-0 leading-tight">
        <span className="block text-sm font-medium text-zinc-900 transition-colors group-hover:text-emerald-800 dark:text-zinc-100 dark:group-hover:text-emerald-300">
          {label}
        </span>
        <span className="block text-xs text-zinc-500 dark:text-zinc-400">
          {venue}
        </span>
      </span>
    </a>
  );
}

export default function ResearchThemes({
  layout = "columns",
}: {
  layout?: "columns" | "rows";
}) {
  const pubs = new Map(getPublications().map((p) => [p.slug, p.metadata]));
  const columns = layout === "columns";

  const papersFor = (theme: Theme) =>
    theme.papers.map((paper) => {
      const meta = pubs.get(paper.slug);
      return (
        <PaperChip
          key={paper.slug}
          label={paper.label}
          venue={paper.venue}
          href={paper.href || meta?.pdfUrl || "/publications"}
          image={paper.image || meta?.image}
        />
      );
    });

  const heading = (theme: Theme) => (
    <div>
      <h3 className="text-[0.95rem] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        {theme.title}
      </h3>
      <p
        className={`mt-1.5 leading-relaxed text-zinc-700 dark:text-zinc-300 ${columns ? "text-[0.95rem] md:text-sm" : "text-[0.95rem]"}`}
      >
        {columns ? theme.homeDescription || theme.description : theme.description}
      </p>
    </div>
  );

  const ongoing = (theme: Theme) => (
    <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
      <span className="font-medium text-emerald-800 dark:text-emerald-300">
        In progress:
      </span>{" "}
      {theme.ongoing}
    </p>
  );

  if (columns) {
    // Home: short descriptions only. Papers and in-progress lines live on Experience.
    return (
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-3 md:gap-y-0">
        {THEMES.map((theme) => (
          <article
            key={theme.title}
            className="border-t-2 border-emerald-600/70 pt-4 dark:border-emerald-400/60"
          >
            {heading(theme)}
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
      {THEMES.map((theme) => (
        <article
          key={theme.title}
          className="grid gap-4 py-6 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_14.5rem] sm:gap-8"
        >
          <div>
            {heading(theme)}
            {ongoing(theme)}
          </div>
          <div className="space-y-3">{papersFor(theme)}</div>
        </article>
      ))}
    </div>
  );
}
