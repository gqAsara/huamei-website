import { MINIMUM_ORDER_QUANTITY } from "./order-terms";

// Do not infer capacity or prices from a different packaging structure.
export const minimumOrder =
  `Huamei’s minimum production order is ${MINIMUM_ORDER_QUANTITY} pieces. List the quantity for each design so we can confirm whether the designs can be combined.`;
export const leadTime =
  "Tell us your destination and required arrival date. We confirm sampling, production after approval and transit separately for your project.";
export const quoteTerms = [
  { label: "Minimum order", value: `${MINIMUM_ORDER_QUANTITY} pieces. Confirm any split by design.` },
  { label: "Samples", value: "Specify a plain or printed sample" },
  { label: "Sample cost", value: "Confirm sample and courier fees separately" },
  { label: "Production", value: "Schedule confirmed after approval" },
  { label: "Delivery", value: "By destination and shipping method" },
];
