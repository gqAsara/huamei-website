const formats: Record<string, string> = {
  rigid: "rigid", magnetic: "rigid", book: "rigid", drawer: "drawer",
  folding: "carton", inserts: "inserts", shoppers: "bag",
};

const sectors: Record<string, string> = {
  cosmetic: "beauty", wellness: "beauty", spirits: "drinks", seasonal: "lifestyle",
};

const finishes = ["hot-foil", "emboss", "deboss", "soft-touch", "spot-uv", "offset", "wraps"];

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
  if (section === "blogs" && slug) {
    const finish = finishes.find((name) => slug.includes(name));
    if (finish) query.set("finish", finish);
    if (slug === "rigid-box-lid-fit-tolerance") query.set("format", "rigid");
  }
  if (["craft", "industry", "blogs", "house"].includes(section)) query.set("source", section);
  return query.size ? "/#quote?" + query.toString() : "/#quote";
}
