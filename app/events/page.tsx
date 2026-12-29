import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { allEvents } from "@/data/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Workshops, technical discussions, guest sessions and industry interactions hosted by the CSI Student Chapter at SRMIST Vadapalani.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Archive"
        title="Learn from people doing the work."
        lead="Browse every session the chapter has run. Open one to see the poster, the photos and the report."
      />

      <section
        aria-labelledby="archive-heading"
        className="container-editorial pt-section pb-band"
      >
        <h2
          id="archive-heading"
          className="display-heading text-headline scroll-mt-28 font-semibold text-navy"
        >
          Every session so far.
        </h2>
        <div className="mt-8 sm:mt-10">
          <EventsExplorer events={allEvents} />
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
