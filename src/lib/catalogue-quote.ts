const formats: Record<string, string> = {
  rigid: "rigid", magnetic: "rigid", book: "rigid", drawer: "drawer",
  folding: "carton", inserts: "inserts", shoppers: "bag",
};

const sectors: Record<string, string> = {
  cosmetic: "beauty", wellness: "beauty", spirits: "drinks", seasonal: "lifestyle",
};

const finishes = ["hot-foil", "emboss", "deboss", "soft-touch", "spot-uv", "offset", "wraps"];

// The catalogue accepts "blog" as an inquiry source and "project" as an editable reference.
const blogBriefs = {
  "luxury-packaging-trends-2027": { project: "Packaging finish samples" },
  "folding-magnetic-box": { project: "Folding magnetic box", format: "collapsible", structure: "magnetic" },
  "folding-gift-box-magnetic-closure": { project: "Magnetic gift box assembly", format: "collapsible", structure: "magnetic" },
  "flat-pack-rigid-boxes-export-shipping": { project: "Flat and assembled shipping comparison", format: "collapsible" },
  "rigid-box-manufacturer-china-low-moq": { project: "Rigid box quantities by design", format: "rigid" },
  "perfume-box-packaging-guide": { project: "Fragrance discovery set", industry: "beauty" },
  "eva-foam-insert-luxury-box": { project: "Fitted EVA insert", format: "inserts" },
  "custom-luxury-paper-bag": { project: "Custom paper shopping bag", format: "bag" },
  "cigar-box-manufacturer-luxury": { project: "Cigar presentation box", format: "rigid", structure: "book" },
} as const;

export type BuyerGuideSlug = keyof typeof blogBriefs;

// Keep the header and article actions in sync with the catalogue inquiry form.
export function quoteForPage(pathname: string) {
  const [, section, slug] = pathname.split("/");
  const query = new URLSearchParams();
  if (section === "industry" && Object.hasOwn(sectors, slug)) {
    query.set("industry", sectors[slug]);
  }
  if (section === "craft" && Object.hasOwn(formats, slug)) {
    query.set("format", formats[slug]);
    if (slug === "magnetic" || slug === "book") query.set("structure", slug);
  }
  if (section === "craft" && finishes.includes(slug)) query.set("finish", slug);
  if (section === "blogs") {
    if (Object.hasOwn(blogBriefs, slug)) {
      for (const [key, value] of Object.entries(blogBriefs[slug as BuyerGuideSlug])) {
        query.set(key, value);
      }
    }
    const finish = finishes.find((name) => slug?.includes(name));
    if (finish) query.set("finish", finish);
    if (slug === "rigid-box-lid-fit-tolerance") query.set("format", "rigid");
    query.set("source", "blog");
  }
  if (["craft", "industry", "house"].includes(section)) query.set("source", section);
  return query.size ? "/#quote?" + query.toString() : "/#quote";
}
