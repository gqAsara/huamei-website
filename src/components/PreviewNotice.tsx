"use client";

import { useSyncExternalStore } from "react";
import { isLocalPreview } from "@/lib/local-preview";

const subscribe = () => () => {};
const onClient = () => isLocalPreview(window.location.hostname);
const onServer = () => process.env.NODE_ENV === "development";

export function PreviewNotice({ checked = false }: { checked?: boolean }) {
  const preview = useSyncExternalStore(subscribe, onClient, onServer);
  if (!preview) return null;
  return (
    <div className="buyer-preview-note" role="status">
      {checked
        ? "Preview complete. Your details and files have stayed in this browser. No message was sent."
        : "Local preview. You can try this form without sending your details or files."}
    </div>
  );
}

// Before hydration, a native submit would bypass the local form preview.
export function useFormReady() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
