// Do not infer capacity or prices from a different packaging structure.
// Until product-specific terms are confirmed, all channels ask for the same inputs.
export const minimumOrder =
  "Minimum quantities depend on the structure, materials and finishes. Include the quantity you need for each design so we can quote the right run.";
export const leadTime =
  "Tell us your destination and required arrival date. We confirm sampling, production after approval and transit separately for your project.";
export const quoteTerms = [
  { label: "Minimum order", value: "By structure and quantity per design" },
  { label: "Samples", value: "Specify a plain or printed sample" },
  { label: "Sample cost", value: "Confirm sample and courier fees separately" },
  { label: "Production", value: "Schedule confirmed after approval" },
  { label: "Delivery", value: "By destination and shipping method" },
];
