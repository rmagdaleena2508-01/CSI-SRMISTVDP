import { EventCard } from "./EventCard";
import type { ChapterEvent } from "@/data/events";

export function EventsGrid({
  events,
  priorityCount = 0,
}: {
  events: ChapterEvent[];
  priorityCount?: number;
}) {
  if (events.length === 0) {
    return (
      <p className="text-lead py-16 text-slate-blue">
        No sessions in this category yet.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3">
      {events.map((event, i) => (
        <li key={event.slug} className="h-full">
          <EventCard event={event} priority={i < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
