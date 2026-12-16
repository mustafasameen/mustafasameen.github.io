import TextLink from "@/components/shared/text-link";
import type { ReactNode } from "react";

export type NewsItem = {
  year: string;
  month: string;
  content: ReactNode;
};

// Newest first.
export const newsItems: NewsItem[] = [
  {
    year: "2026",
    month: "Nov",
    content: (
      <>
        Three of our papers were at ACM SIGSPATIAL 2026 in Riverside, CA, and I
        presented GAUGE and Look Both Ways. Look Both Ways placed 4th of 80
        teams in the{" "}
        <TextLink href="https://takayabe0505.github.io/humob-2026/">
          HuMob Challenge
        </TextLink>
        .
      </>
    ),
  },
  {
    year: "2026",
    month: "Sep",
    content: (
      <>
        Three papers accepted at ACM SIGSPATIAL 2026:{" "}
        <TextLink href="https://takayabe0505.github.io/humob-2026/">
          HuMob
        </TextLink>
        ,{" "}
        <TextLink href="https://rsvp.withgoogle.com/events/sigspatial-2026-umfm-workshop">
          UMFM
        </TextLink>{" "}
        and{" "}
        <TextLink href="https://events.ornl.gov/acmsigspatial-geoai2026/">
          GeoAI
        </TextLink>
        .
      </>
    ),
  },
  {
    year: "2026",
    month: "Jan",
    content: (
      <>
        Our paper on the GHOST home detection software was accepted to the{" "}
        <TextLink href="https://trb.org/AnnualMeeting/AnnualMeeting.aspx">
          Transportation Research Board 105th Annual Meeting
        </TextLink>
        .
      </>
    ),
  },
  {
    year: "2025",
    month: "Sep",
    content: (
      <>
        Released the{" "}
        <TextLink href="https://arxiv.org/abs/2509.18181">
          SAPA preprint
        </TextLink>{" "}
        on theory-guided LLMs for ridesourcing mode choice modeling.
      </>
    ),
  },
  {
    year: "2025",
    month: "Jul",
    content: (
      <>
        Completed a summer research internship at the{" "}
        <TextLink href="https://mobility.mit.edu/">
          MIT JTL-Transit Lab
        </TextLink>
        .
      </>
    ),
  },
];
