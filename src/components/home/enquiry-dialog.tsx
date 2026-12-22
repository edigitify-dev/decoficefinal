"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type EnquiryDialogProps = { open: boolean; onClose: () => void };

export function EnquiryDialog({ open, onClose }: EnquiryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (open) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [open]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error ?? "We couldn’t send your enquiry. Please try again.");
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setError(
        error instanceof Error ? error.message : "We couldn’t send your enquiry. Please try again.",
      );
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="enquiry-dialog"
      aria-labelledby="enquiry-title"
      onCancel={onClose}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="enquiry-dialog-content">
        <button
          type="button"
          className="dialog-close"
          aria-label="Close enquiry form"
          onClick={onClose}
        >
          ×
        </button>
        <p className="eyebrow">LET’S CREATE SOMETHING CONSIDERED</p>
        <h2 id="enquiry-title" className="font-cormorant">
          Tell us about your space.
        </h2>
        {status === "success" ? (
          <div role="status" className="enquiry-success">
            <p>Thank you. Your enquiry has been sent to the Decofice team.</p>
            <button type="button" className="button-link button-link--primary" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="enquiry-form">
            <div className="grid grid-cols-2 gap-5">
              <label>
                Name
                <input name="name" autoComplete="name" required maxLength={120} />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required maxLength={254} />
              </label>
            </div>
            <label>
              Phone
              <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
            </label>
            <label>
              Project type
              <select name="projectType" required defaultValue="">
                <option value="" disabled>
                  Select a project type
                </option>
                <option>Residential</option>
                <option>Resorts &amp; Hotels</option>
                <option>Commercial</option>
                <option>Design Consultation</option>
              </select>
            </label>
            <label>
              What do you have in mind?
              <textarea
                name="message"
                rows={4}
                required
                minLength={10}
                maxLength={5000}
                placeholder="Tell us about your location, space and requirements."
              />
            </label>
            <label className="honeypot" aria-hidden="true">
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="button-link button-link--primary"
            >
              {status === "sending" ? "Sending…" : "Send Enquiry"}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
