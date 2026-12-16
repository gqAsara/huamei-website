import type { ComponentPropsWithoutRef } from "react";

// The catalogue is served as a static HTML document via a rewrite.
// Its hash router must load before following a product or inquiry link.
export function CatalogueLink({ href, ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  return <a href={href} {...props} />;
}
