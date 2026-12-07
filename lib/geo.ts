import "server-only";
import { geoMercator, geoPath, geoContains, geoEquirectangular, type GeoProjection } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import countries110 from "world-atlas/countries-110m.json";
import countries50 from "world-atlas/countries-50m.json";
import { markets, site } from "./site";

// Geometry is computed on the server at build time: the browser receives only SVG path strings.
type C = FeatureCollection<Geometry, { name: string }>;
const fc = (t: unknown) => {
  const topo = t as Topology<{ countries: GeometryCollection<{ name: string }> }>;
  return feature(topo, topo.objects.countries) as C;
};

// world-atlas uses ISO numeric ids.
const ISO: Record<string, string> = { ARE: "784", OMN: "512", MDV: "462", LKA: "144", MYS: "458", SGP: "702", IDN: "360", VNM: "704", IND: "356" };

export type MarketMap = {
  width: number;
  height: number;
  land: string;
  india: string;
  goa: [number, number];
  targets: { id: string; name: string; categories: string[]; path: string | null; at: [number, number]; arc: string }[];
};

export function marketMap(): MarketMap {
  const width = 1000;
  const height = 640;
  const world = fc(countries50);
  const box: Feature = {
    type: "Feature",
    properties: {},
    geometry: { type: "MultiPoint", coordinates: [[46, 30], [112, -10]] },
  };
  const proj = geoMercator().fitExtent([[10, 10], [width - 10, height - 10]], box);
  const path = geoPath(proj).digits(1);
  const byId = new Map(world.features.map((f) => [String(f.id), f]));
  const goa = proj([site.goa.lon, site.goa.lat]) as [number, number];
  const land = world.features
    .filter((f) => {
      const [[x0, y0], [x1, y1]] = path.bounds(f);
      return x1 > 0 && x0 < width && y1 > 0 && y0 < height;
    })
    .map((f) => path(f) ?? "")
    .join("");
  return {
    width,
    height,
    land,
    india: path(byId.get(ISO.IND)!) ?? "",
    goa,
    targets: markets.map((m) => {
      const at = proj([m.lon, m.lat]) as [number, number];
      const f = byId.get(ISO[m.id]);
      const mx = (goa[0] + at[0]) / 2;
      const my = Math.min(goa[1], at[1]) - Math.hypot(at[0] - goa[0], at[1] - goa[1]) * 0.35;
      return { id: m.id, name: m.name, categories: m.categories, path: f ? path(f) : null, at, arc: `M${goa[0]},${goa[1]} Q${mx},${my} ${at[0]},${at[1]}` };
    }),
  };
}

// India outline for the About section, with Goa marked.
export function indiaMap() {
  const india = fc(countries50).features.find((f) => String(f.id) === ISO.IND)!;
  const proj = geoMercator().fitExtent([[20, 20], [480, 540]], india);
  return { path: geoPath(proj).digits(1)(india) ?? "", goa: proj([site.goa.lon, site.goa.lat]) as [number, number], width: 500, height: 560 };
}

// A dotted world map (equirectangular), for the contact background.
export function dottedWorld(step = 2.6) {
  const land = fc(countries110);
  const width = 1000;
  const height = 500;
  const proj: GeoProjection = geoEquirectangular().fitSize([width, height], { type: "Sphere" } as never);
  const dots: [number, number][] = [];
  for (let lat = 80; lat > -58; lat -= step)
    for (let lon = -180; lon < 180; lon += step) {
      if (land.features.some((f) => geoContains(f, [lon, lat]))) {
        const p = proj([lon, lat]);
        if (p) dots.push([Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]);
      }
    }
  return { width, height, dots, goa: proj([site.goa.lon, site.goa.lat]) as [number, number] };
}
