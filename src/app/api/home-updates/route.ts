import { getCompanyUpdates } from "@/lib/company-updates";
import { getNewsIssues } from "@/lib/news";

export const dynamic = "force-static";
export const revalidate = 60;

export async function GET() {
  const [[question], [company]] = await Promise.all([getNewsIssues(1), getCompanyUpdates()]);
  return Response.json({
    question: question ? {
      date: question.date, title: question.title, summary: question.summary,
    } : null,
    company: company ? {
      date: company.date, title: company.title, summary: company.summary,
      href: "/company-updates#" + company.slug,
    } : null,
  });
}
