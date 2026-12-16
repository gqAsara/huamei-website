"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { PreviewNotice, useFormReady } from "@/components/PreviewNotice";
import { isLocalPreview } from "@/lib/local-preview";
import { ATTACHMENT_ACCEPT, validateAttachments } from "@/lib/commission";

const PendingContext = createContext(false);
const DELIVERY_ERROR = "Couldn't deliver right now. Please try again or email jackychan@huamei.io.";

type InquiryEvent = "quote_open" | "quote_start" | "generate_lead";
declare global {
  interface Window {
    huameiTrackInquiry?: (event: InquiryEvent, entry: "catalogue" | "begin") => void;
  }
}

export function BeginForm({ children }: { children: ReactNode }) {
  const [previewed, setPreviewed] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);
  const opened = useRef(false);
  const started = useRef(false);
  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    window.huameiTrackInquiry?.("quote_open", "begin");
  }, []);

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  function start() {
    if (started.current) return;
    started.current = true;
    window.huameiTrackInquiry?.("quote_start", "begin");
  }

  function startFromField(event: ChangeEvent<HTMLFormElement>) {
    setPreviewed(false);
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) return;
    if (!field.name || field.name === "company_website" || field.type === "hidden") return;
    start();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    setPreviewed(false);
    const formData = new FormData(event.currentTarget);
    const files = formData.getAll("attachments").filter(
      (value): value is File => value instanceof File && (value.size > 0 || value.name.length > 0),
    );
    const attachmentError = validateAttachments(files);
    if (attachmentError) {
      setError(attachmentError);
      return;
    }

    setError(null);
    if (isLocalPreview(window.location.hostname)) {
      setPreviewed(true);
      return;
    }
    inFlight.current = true;
    setPending(true);
    try {
      const response = await fetch("/api/commission", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
        signal: AbortSignal.timeout(30_000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        setError(
          typeof result?.error === "string" ? result.error : DELIVERY_ERROR,
        );
        return;
      }
      if (result.analyticsLead === true) window.huameiTrackInquiry?.("generate_lead", "begin");
      window.location.assign("/begin/sent");
    } catch {
      setError(DELIVERY_ERROR);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <PendingContext.Provider value={pending}>
      <form
        className="bg-form"
        method="post"
        action="/api/commission"
        autoComplete="off"
        encType="multipart/form-data"
        aria-busy={pending}
        onChange={startFromField}
        onDrop={(event) => {
          setPreviewed(false);
          if (event.dataTransfer.files.length && event.target instanceof Element && event.target.closest(".bg-drop")) start();
        }}
        onSubmit={submit}
      >
        <PreviewNotice />
        {children}
        {previewed && <PreviewNotice checked />}
        {pending && <p role="status">Sending your project…</p>}
        {error && (
          <p
            ref={errorRef}
            tabIndex={-1}
            role="alert"
            style={{ color: "var(--ink)", marginTop: 20 }}
          >
            {error}
          </p>
        )}
      </form>
    </PendingContext.Provider>
  );
}

export function AttachmentInput() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const error = validateAttachments(files);

  return (
    <>
      <div
        className="bg-drop"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          if (inputRef.current && event.dataTransfer.files.length) {
            inputRef.current.files = event.dataTransfer.files;
            setFiles(Array.from(event.dataTransfer.files));
          }
        }}
      >
        <div className="l">
          <div className="t">Drop files here, or browse.</div>
          <div className="d">PDF · AI · INDD · PNG · JPG · 3 MiB total</div>
        </div>
        <label
          className="r"
          htmlFor="project-attachments"
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              inputRef.current?.click();
            }
          }}
        >
          Browse
        </label>
        <input
          ref={inputRef}
          id="project-attachments"
          type="file"
          name="attachments"
          aria-label="Project attachments"
          aria-describedby="attachment-feedback"
          accept={ATTACHMENT_ACCEPT}
          multiple
          hidden
          onChange={(event) => setFiles(Array.from(event.target.files ?? []))}
        />
      </div>
      <div id="attachment-feedback" aria-live="polite">
        {files.length > 0 && (
          <p style={{ fontSize: 13, overflowWrap: "anywhere" }}>
            {files.map((file) => file.name).join(", ")}
          </p>
        )}
        {error && <p role="alert">{error}</p>}
      </div>
    </>
  );
}

export function SubmitButton() {
  const pending = useContext(PendingContext);
  const ready = useFormReady();
  return (
    <button className="hm-plate" type="submit" disabled={pending || (!ready && process.env.NODE_ENV === "development")}>
      <span className="roman">→</span> {pending ? "Sending…" : "Send project"}
    </button>
  );
}
