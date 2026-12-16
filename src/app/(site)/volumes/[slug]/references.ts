import { VOLUMES } from "@/lib/volumes";

// These are starting points for a new brief, not manufacturing records for a brand.
const finishes = {
  "hot-foil": "Hot foil stamping",
  deboss: "Debossing",
  offset: "Offset printing",
  wraps: "Paper or cloth wrap",
} as const;

type Details = {
  format: "rigid" | "carton" | "drawer" | "bag";
  industry: "drinks" | "food" | "lifestyle" | "fashion" | "beauty";
  finish: keyof typeof finishes;
  structure?: "book";
  detail: string;
  check: string;
  views: string[];
};

const details: Record<string, Details> = {
  "pink-food-sleeve": {
    format: "carton", industry: "food", finish: "offset",
    detail: "The long sleeve leaves room for a fruit illustration at one end and a large wordmark at the other.",
    check: "Send the wrapped product size and indicate which end faces the shopper.",
    views: ["Pink printed sleeve", "End panel", "Alternate fruit design", "Colour range"],
  },
  "man-made-crayon": {
    format: "rigid", industry: "lifestyle", finish: "offset", structure: "book",
    detail: "Illustrated covers open like books. A shallow recess inside keeps the puzzle pieces together.",
    check: "Share the piece count and the depth of the stacked contents so we can check the hinge clearance.",
    views: ["Illustrated covers", "Standing cover", "Tray and puzzle pieces", "Box colours", "Open covers"],
  },
  "glees-grove": {
    format: "carton", industry: "beauty", finish: "offset",
    detail: "A fine botanical print covers the front of the soap carton. The narrow side panel carries the design around the corner.",
    check: "Send the wrapped bar dimensions and a copy of the artwork so we can check the folds against the print.",
    views: ["Side panel", "Botanical front panel"],
  },
  "heritage-tea": {
    format: "rigid", industry: "lifestyle", finish: "hot-foil",
    detail: "A shallow, lift-off lid opens to a single layer of individually wrapped tea portions.",
    check: "Give us the number of portions and the filled sachet size. The seals can take up extra room around the edges.",
    views: ["Closed tea box", "Lid and wrapped portions"],
  },
  "red-ribbon-shopper": {
    format: "bag", industry: "fashion", finish: "wraps",
    detail: "A broad ribbon handle contrasts with the red paper and folds flat against the bag.",
    check: "Share the packed weight and the size of the largest box the bag needs to carry.",
    views: ["Ribbon and side gusset", "Front panel"],
  },
  "black-corded": {
    format: "bag", industry: "fashion", finish: "wraps",
    detail: "A dark cord and a deep side gusset give the shop bag a clean front face.",
    check: "Send the packed weight and preferred handle drop. Check hand clearance with the bag fully loaded.",
    views: ["Cord handles and gusset", "Front panel"],
  },
  "heart-window": {
    format: "rigid", industry: "beauty", finish: "wraps",
    detail: "The lid follows the heart-shaped base. A wide window frames the contents while the pink rim conceals the edges.",
    check: "Share a top view of the arrangement and mark which items should show through the window.",
    views: ["Open presentation box", "Shaped window and rim"],
  },
  "lavender-orchid": {
    format: "rigid", industry: "beauty", finish: "hot-foil",
    detail: "Fine orchid lines catch the light on a pale lavender lid. The lid lifts away to expose the full tray.",
    check: "Send the motif as vector artwork so we can check the finest lines on a foil swatch.",
    views: ["Orchid lid detail", "Lift-off lid and tray"],
  },
  heigouqi: {
    format: "drawer", industry: "lifestyle", finish: "wraps",
    detail: "A warm, light sleeve sits over a dark tray. The proportions keep the individual sachets together in a compact pack.",
    check: "Share the filled sachet thickness and count. Check whether a finger recess or pull tab would make removal easier.",
    views: ["Contrasting outer and tray", "Individual sachets"],
  },
  "mustard-deco": {
    format: "rigid", industry: "lifestyle", finish: "offset",
    detail: "The lid carries a quiet geometric pattern. A reflective lining changes the appearance of the box as it opens.",
    check: "Share the contents and their dimensions so we can allow space for the lining and lid.",
    views: ["Patterned lid", "Reflective lining"],
  },
  "cobalt-drum": {
    format: "rigid", industry: "drinks", finish: "wraps", structure: "book",
    detail: "Two curved halves open along a vertical hinge. The inner panels form a recess for the bottle.",
    check: "Send the diameter, cap height and filled weight. The two halves need to clear the widest point as they close.",
    views: ["Closed cylindrical case", "Bottle recess and hinge", "Curved outer panels"],
  },
  "oriental-memoirs": {
    format: "drawer", industry: "lifestyle", finish: "wraps",
    detail: "A cut-out screen rises above the deep blue base. The openings frame a metallic ornament at the centre.",
    check: "Share the artwork and the position of the object behind it. We can check how the two layers align on a sample.",
    views: ["Raised screen", "Inside the case", "Screen and centrepiece"],
  },
  yangshao: {
    format: "rigid", industry: "drinks", finish: "deboss",
    detail: "A red bottle silhouette sits inside a narrow frame. The contrasting blue reference shows how a smaller label changes the front panel.",
    check: "Send a bottle profile and mark the areas for relief. Fine details need a physical impression test on the chosen paper.",
    views: ["Red bottle silhouette", "Blue front panel"],
  },
  "wuliangye-clamshell": {
    format: "rigid", industry: "drinks", finish: "wraps", structure: "book",
    detail: "The case opens to reveal a fitted bottle recess. Two shaped sections leave room for the closure and shoulders.",
    check: "Include the full bottle profile, filled weight and cap size so we can check support at both ends.",
    views: ["Open case and fitted recess", "Green exterior"],
  },
  "taozui-9": {
    format: "rigid", industry: "drinks", finish: "hot-foil",
    detail: "The curved motif on the front panel follows the shape of the pale ceramic bottle.",
    check: "Send the widest body measurement, neck profile and weight of the filled bottle for an insert test.",
    views: ["Ceramic bottle and cloud motif", "Related two-tone bottle pack"],
  },
  hetaowang: {
    format: "rigid", industry: "drinks", finish: "hot-foil",
    detail: "An open front frames the bottle between green side panels. The base and neck support stay visible in the opening.",
    check: "Mark the area of the label that must remain visible and share the filled bottle weight.",
    views: ["Front opening and base", "Side panel and neck support"],
  },
  "shede-6": {
    format: "rigid", industry: "drinks", finish: "offset",
    detail: "The dark and light fields on the box repeat the colour split on the bottle.",
    check: "Send the label artwork and a colour target. Compare the bottle and printed paper together under the same light.",
    views: ["Bottle and two-tone box", "Side panel and colour split"],
  },
  "wuliangye-68": {
    format: "rigid", industry: "drinks", finish: "hot-foil",
    detail: "Fine metallic borders frame the red front panel. The side view shows how the margins carry around the corner.",
    check: "Share the bottle dimensions and vector artwork. We can test the border position and foil lines on a wrapped corner.",
    views: ["Gold border on a red panel", "Side and front panel study"],
  },
  "danquan-cave": {
    format: "rigid", industry: "drinks", finish: "hot-foil", structure: "book",
    detail: "A small metallic emblem sits against a textured blue cover. The red variation uses a handle above the panels.",
    check: "Send the filled bottle weight, cover artwork and preferred opening direction.",
    views: ["Blue textured cover", "Red variation with a handle"],
  },
  "zhonghua-dragon": {
    format: "rigid", industry: "drinks", finish: "hot-foil",
    detail: "The side panel carries a dragon motif, while a circular gold detail draws attention to the front.",
    check: "Mark the foil areas on the artwork and indicate where the design crosses a wrapped edge.",
    views: ["Dragon motif on the side", "Circular gold detail"],
  },
  "tianamen-jiu": {
    format: "rigid", industry: "drinks", finish: "hot-foil", structure: "book",
    detail: "A narrow metallic frame sets off the red face. The second view shows an alternative arrangement with a circular centrepiece.",
    check: "Send the artwork and opening direction so we can check the border against the hinge and corners.",
    views: ["Framed front panel", "Circular centrepiece study"],
  },
  "t2-tea": {
    format: "drawer", industry: "lifestyle", finish: "offset",
    detail: "A yellow sleeve covers part of the tea assortment, leaving a band of contrasting colours visible at the end.",
    check: "Give us the number and size of the inner packs. Indicate how much colour should remain visible with the sleeve in place.",
    views: ["Sleeve and coloured packs", "Angled view of sleeve opening"],
  },
  collgene: {
    format: "carton", industry: "beauty", finish: "offset",
    detail: "Short dust flaps fold beneath the top panel of the skincare carton. The opening needs to clear the widest part of the container.",
    check: "Include the jar diameter, cap height and filled weight. We can check clearance with a plain paper sample.",
    views: ["Top panel beside the jar", "Side flaps and container", "Carton opening"],
  },
  kefumei: {
    format: "carton", industry: "beauty", finish: "offset",
    detail: "White and blue packs use different proportions across the range. The same reading direction helps keep the panels consistent.",
    check: "Send the sizes for each product and note whether the pack stands upright or sits flat on the shelf.",
    views: ["White skincare pack", "Upright packs", "Blue and white formats"],
  },
  hongxing: {
    format: "rigid", industry: "drinks", finish: "offset", structure: "book",
    detail: "The yellow cover opens to one side. A fitted interior presents the decorated bottle upright.",
    check: "Share the widest bottle measurement and cap profile so we can check access when the cover swings open.",
    views: ["Open cover and bottle", "Bottle and illustrated exterior"],
  },
  dukang: {
    format: "rigid", industry: "drinks", finish: "hot-foil",
    detail: "The outer panels open around a faceted platform. A separate shaped support locates the bottle inside the case.",
    check: "Send the filled bottle weight and base profile. We can check how the support sits inside the opening panels.",
    views: ["Open display platform", "Shaped bottle support", "Exterior panels"],
  },
};

export function referenceFor(slug: string) {
  const volume = VOLUMES.find((item) => item.slug === slug);
  if (!volume) return null;
  const info = details[slug];
  const { industry, format, finish, structure } = info;
  const params = new URLSearchParams({
    project: volume.name,
    format, industry, source: "article", finish,
    ...(structure ? { structure } : {}),
  });
  return {
    ...volume,
    ...info,
    suggestedFinish: finishes[finish],
    quote: "/#quote?" + params.toString(),
  };
}
