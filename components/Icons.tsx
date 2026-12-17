import type { IconName } from "@/lib/content";

const paths: Record<IconName, string> = {
  mot: "M9 12h6M12 9v6M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
  service: "M12 3v4M12 17v4M4.9 6.5l2.8 2.8M16.3 14.7l2.8 2.8M3 12h4M17 12h4M4.9 17.5l2.8-2.8M16.3 9.3l2.8-2.8",
  tyre: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  brake: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12h8M12 4v3M12 17v3M4.8 7.5l2.2 1.5M17 15l2.2 1.5",
  diag: "M4 14l4-4 3 3 5-6 4 4",
  repair: "M14.7 6.3a4 4 0 0 0-5.6 5.6L4 17v3h3l5.1-5.1a4 4 0 0 0 5.6-5.6l-2.2 2.2-2.4-2.4 2.2-2.2z",
  chain: "M8 8h.01M16 16h.01M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM16 20a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM10.5 10.5l3 3",
  book: "M6 4h11a2 2 0 0 1 2 2v14H8a2 2 0 0 0-2 2V4zM6 4a2 2 0 0 0-2 2v14",
  drop: "M12 3l6 7a6 6 0 1 1-12 0l6-7z",
  ride: "M5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 14h5l3-5h3",
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={paths[name]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
