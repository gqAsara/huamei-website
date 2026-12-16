import Link from "next/link";
import { CatalogueLink } from "@/components/CatalogueLink";
import type { BuyerGuideSlug } from "@/lib/catalogue-quote";

type Guide = {
  question: string;
  answer: string;
  checks?: string[];
  links: [path: string, label: string][];
};

const guides: Record<BuyerGuideSlug, Guide> = {
  "luxury-packaging-trends-2027": {
    question: "How do I turn a finish I like into a sample brief?",
    answer: "Ask for the same logo on two wraps. Photograph both under the same light and compare the edges after folding. Keep the signed sample with the artwork revision.",
    links: [
      ["/craft/wraps", "Compare wraps"],
      ["/work/nocturne", "See foil on a fragrance set"],
      ["/work/linen", "See a printed paper band"],
    ],
  },
  "folding-magnetic-box": {
    question: "Is it cheaper to ship 500 magnetic boxes flat or assembled?",
    answer: "Flat packing costs less per finished set only if the freight savings cover any extra cost of the folding structure, separate cartons for inserts and assembly at your warehouse.",
    checks: [
      "Request both quotes with the same internal dimensions, board, wrap, logo finish and insert.",
      "For each option, add the goods, one-time charges, delivery and local assembly. Count each cost once, then divide by 500.",
      "Compare the first order and an unchanged repeat order separately. Ask which tools the factory can reuse.",
    ],
    links: [
      ["/work/fold", "See a folding box design"],
      ["/blogs/flat-pack-rigid-boxes-export-shipping", "Compare carton loads"],
    ],
  },
  "folding-gift-box-magnetic-closure": {
    question: "How much assembly time should I allow for a folding box?",
    answer: "Time a physical sample from opening the flat pack to seating the insert and closing the lid. If both options need work at your warehouse, time each one. For a run of 500, multiply minutes per set by 500 and divide by 60 to get labour hours. Apply the same local hourly rate to both options.",
    links: [
      ["/work/fold", "Inspect the hinged corners"],
      ["/blogs/folding-magnetic-box", "Compare costs per set"],
    ],
  },
  "flat-pack-rigid-boxes-export-shipping": {
    question: "What should a carton packing list include for a freight quote?",
    answer: "Request a separate packing list for each option. An insert that fits inside an assembled box may need a separate carton when the box travels flat. Include those cartons in the freight quote.",
    checks: [
      "For each carton size, record the number of cartons, sets per carton, outside dimensions in centimetres and gross weight in kilograms.",
      "Use the same delivery postcode, arrival date and currency. Check which duties and delivery charges each quote includes.",
    ],
    links: [
      ["/work/fold", "View a folding box"],
      ["/craft/inserts", "Compare inserts"],
    ],
  },
  "rigid-box-manufacturer-china-low-moq": {
    question: "Can I split a rigid box order across three designs?",
    answer: "Tell us how many of each design you need and which dimensions, colours and finishes change. We’ll check whether one common box with different sleeves can run together and quote separate print runs for comparison.",
    checks: [
      "Ask for the box, printed sleeves and setup charges to be listed separately.",
      "For a repeat order, specify which artwork and cutting tools stay the same.",
    ],
    links: [
      ["/work/linen", "See a box with a printed band"],
      ["/blogs/rigid-box-tooling-costs", "Check tooling charges"],
    ],
  },
  "perfume-box-packaging-guide": {
    question: "How do I check a six-vial discovery set before approval?",
    answer: "Use filled vials with their caps and labels in place. Try the same set in a drawer and a folded card wallet. Check that the cover clears the caps, then remove a middle vial without disturbing its neighbours. Inspect the labels for scuffs after putting the vial back.",
    links: [
      ["/work/nocturne", "Six-slot drawer design"],
      ["/work/vials", "Folded vial wallet"],
      ["/craft/inserts", "Insert options"],
    ],
  },
  "eva-foam-insert-luxury-box": {
    question: "What does the factory need to cut a three-cavity insert?",
    answer: "Send a drawing of each item with its widest dimensions, filled weight and cap profile. Mark which way the labels face and where fingers should reach. On a sample, check that the middle item lifts clear and all three sit below the closed lid.",
    links: [
      ["/drawings/insert", "Insert drawing"],
      ["/work/clay", "Three-piece skincare tray"],
    ],
  },
  "custom-luxury-paper-bag": {
    question: "How do I size a paper bag for a boxed perfume?",
    answer: "Measure the finished box with its sleeve or ribbon in place. Check it against the open gusset, handle knots and base board with the full weight inside. Lift both handles together and check that the box stays level. For matching colours, review the printed bag and box under the same light.",
    links: [
      ["/drawings/paper-bag", "Paper bag drawing"],
      ["/work/ribbon", "Ribbon handle designs"],
      ["/work/tide", "Perfume box design"],
    ],
  },
  "cigar-box-manufacturer-luxury": {
    question: "How do I specify a cloth-bound presentation box?",
    answer: "Send the item count, maximum diameter and length including any sleeve. Compare a flat spine with a rounded one using the same cloth swatch and foil die. State separately if you need humidity control.",
    links: [
      ["/craft/book", "Book-style construction"],
      ["/blogs/book-cloth-buckram-rigid-box", "Compare cover materials"],
      ["/drawings/insert", "Insert drawing"],
    ],
  },
};

export function ProcurementGuide({ slug }: { slug: string }) {
  if (!Object.hasOwn(guides, slug)) return null;
  const { question, answer, checks, links } = guides[slug as BuyerGuideSlug];
  return (
    <section className="mp-prose mp-buying-guide" aria-labelledby="buying-guide">
      <h2 id="buying-guide">{question}</h2>
      <p>{answer}</p>
      {checks && <ul>{checks.map(check => <li key={check}>{check}</li>)}</ul>}
      <nav aria-label="Related designs and guidance">
        {links.map(([href, label]) => href.startsWith("/work/") || href.startsWith("/drawings/") ? (
          <CatalogueLink key={href} href={href}>{label}</CatalogueLink>
        ) : (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
    </section>
  );
}
