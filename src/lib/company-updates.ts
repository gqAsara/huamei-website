import { isPublic, querySanity } from "./news";

type CompanyUpdate = {
  slug: string;
  date: string;
  title: string;
  summary: string;
  body?: string;
  photo?: { url: string; alt: string };
};

export async function getCompanyUpdates(now = new Date()): Promise<CompanyUpdate[]> {
  const rows = await querySanity<CompanyUpdate[]>(
    `*[_type == "companyUpdate" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))]
      | order(date desc, _createdAt desc) {
        date, title, summary, body, "slug": slug.current, photo{alt, "url": asset->url}
      }`,
    {}, "company-updates",
  );
  if (!Array.isArray(rows)) return [];
  return rows.filter((row) => isPublic(row, now) &&
    typeof row.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug));
}
