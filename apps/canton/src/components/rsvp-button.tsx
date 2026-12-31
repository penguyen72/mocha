"use client";

import type { ReactNode } from "react";

export const RSVP_DIALOG_ID = "rsvp-dialog";

/** Any RSVP button on the page: opens the one RSVP form dialog. */
export function RsvpButton({ className, children }: { className: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-controls={RSVP_DIALOG_ID}
      className={className}
      onClick={() => {
        const dialog = document.getElementById(RSVP_DIALOG_ID);
        if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
      }}
    >
      {children}
    </button>
  );
}
