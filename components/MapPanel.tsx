import { BUSINESS } from "@/lib/business";

export function MapPanel() {
  const bbox = "-0.2565,51.5032,-0.2355,51.5106";
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${BUSINESS.lat}%2C${BUSINESS.lng}`;
  return (
    <iframe
      className="map"
      title="Map of W3 Motorcycles at 12 to 14 The Vale, Acton"
      src={src}
      loading="lazy"
    />
  );
}
