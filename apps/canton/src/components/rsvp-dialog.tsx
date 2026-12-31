"use client";

import { useId, useRef, useState, type FormEvent } from "react";

import type { RsvpFormCopy } from "@/content/site-content";
import type { Language } from "@/lib/language";
import { MAX_PARTY_SIZE, SIDES, type GuestName, type Side } from "@/lib/rsvp";

import { CloseIcon } from "./art";
import { RSVP_DIALOG_ID } from "./rsvp-button";

type Status = "editing" | "sending" | "done";
type Attending = "yes" | "no" | null;

const inputClass =
  "block min-h-[50px] w-full rounded-xl border border-field bg-white px-3.5 text-base text-[#4f3a3f] placeholder:text-ink-soft focus:border-plum focus:outline-2 focus:outline-offset-1 focus:outline-plum/30";
const labelClass = "text-sm font-medium text-plum";

const emptyPerson = (): GuestName => ({ firstName: "", lastName: "" });

/**
 * The full-screen RSVP form, opened by any RsvpButton. Each invitation goes to a family, so the
 * form asks yes/no first, then whose guest they are (which side of the room they sit on), then how
 * many people are coming, then one name row per person (the first row is the person replying). Declining asks only for the replier's name. Sends to /api/rsvp.
 */
export function RsvpDialog({ language, copy }: { language: Language; copy: RsvpFormCopy }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const ids = useId();
  const [status, setStatus] = useState<Status>("editing");
  const [error, setError] = useState<string | null>(null);
  const [attending, setAttending] = useState<Attending>(null);
  const [side, setSide] = useState<Side | null>(null);
  const [people, setPeople] = useState<GuestName[]>([emptyPerson()]);
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const partySize = attending === "yes" ? people.length : 1;
  const visiblePeople = people.slice(0, partySize);

  const reset = () => {
    setStatus("editing");
    setError(null);
    setAttending(null);
    setSide(null);
    setPeople([emptyPerson()]);
    setContact("");
    setMessage("");
    setWebsite("");
  };

  const close = () => dialogRef.current?.close();

  const changePartySize = (next: number) => {
    const size = Math.min(MAX_PARTY_SIZE, Math.max(1, next));
    setPeople((current) => Array.from({ length: size }, (_, i) => current[i] ?? emptyPerson()));
  };

  const updatePerson = (index: number, field: keyof GuestName, value: string) => {
    setPeople((current) => current.map((p, i) => (i === index ? { ...p, [field]: value } : p)));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const replier = people[0];
    if (!attending || (!replier.firstName.trim() && !replier.lastName.trim())) {
      setError(copy.missingFields);
      return;
    }
    if (attending === "yes" && !side) {
      setError(copy.sideMissing);
      return;
    }
    setError(null);
    setStatus("sending");
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language,
          firstName: replier.firstName,
          lastName: replier.lastName,
          attending,
          side: attending === "yes" ? side : "",
          partySize: attending === "yes" ? partySize : 0,
          guests: attending === "yes" ? visiblePeople.slice(1) : [],
          contact,
          message,
          website,
        }),
      });
      if (!response.ok) throw new Error(`RSVP failed with ${response.status}`);
      setStatus("done");
    } catch {
      setError(copy.sendFailed);
      setStatus("editing");
    }
  };

  // Vietnamese names are written family name first.
  const nameOrder = copy.familyNameFirst
    ? (["lastName", "firstName"] as const)
    : (["firstName", "lastName"] as const);
  const fieldLabel = (field: keyof GuestName) => (field === "firstName" ? copy.firstName : copy.lastName);

  const titleId = `${ids}-title`;
  const choiceClass = (selected: boolean) =>
    `flex min-h-14 w-full items-center gap-3 rounded-[14px] px-4 text-left text-base font-medium text-plum ${
      selected ? "border-2 border-plum bg-petal" : "border border-field bg-white"
    }`;
  const dotClass = (selected: boolean) =>
    `size-5 flex-none rounded-full ${selected ? "border-[6px] border-plum" : "border-[1.5px] border-outline"}`;

  return (
    <dialog
      id={RSVP_DIALOG_ID}
      ref={dialogRef}
      className="rsvp-dialog"
      aria-labelledby={titleId}
      onClose={() => {
        if (status === "done") reset();
      }}
    >
      <div lang={language} className="min-h-full font-sans text-ink">
        <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-line bg-white py-2 pr-2 pl-5">
          <h2 id={titleId} className="m-0 flex-1 font-display text-xl font-normal text-plum">
            {copy.title}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label={copy.closeLabel}
            className="flex size-11 items-center justify-center rounded-full bg-pill text-plum"
          >
            <CloseIcon />
          </button>
        </div>

        {status === "done" ? (
          <div className="px-7 pt-[72px] pb-12 text-center">
            <svg width="56" height="56" viewBox="-20 -20 40 40" className="mx-auto" aria-hidden="true">
              <use href="#art-blossom" />
            </svg>
            <p role="status" className="mt-[18px] font-display text-[28px] leading-tight text-plum">
              {attending === "no" ? copy.noTitle : copy.yesTitle}
            </p>
            <p className="mx-auto mt-3.5 max-w-[300px] font-display text-base leading-relaxed text-ink italic">
              {attending === "no" ? copy.noText : copy.yesText}
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-7 min-h-[52px] rounded-full border border-outline bg-white px-7 text-[15px] font-medium text-plum"
            >
              {copy.back}
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="px-6 pt-6 pb-10">
            <p className="m-0 text-[15px] leading-relaxed">{copy.intro}</p>

            <fieldset className="mt-6 border-0 p-0">
              <legend className={labelClass}>{copy.attendQuestion}</legend>
              <div className="mt-2.5 flex flex-col gap-2.5">
                {(["yes", "no"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={attending === value}
                    onClick={() => {
                      setAttending(value);
                      setError(null);
                    }}
                    className={choiceClass(attending === value)}
                  >
                    <span className={dotClass(attending === value)} aria-hidden="true" />
                    {value === "yes" ? copy.yes : copy.no}
                  </button>
                ))}
              </div>
            </fieldset>

            {attending === "yes" && (
              <fieldset className="mt-6 border-0 p-0">
                <legend className={labelClass}>{copy.sideQuestion}</legend>
                <p className="mt-1 mb-0 text-[13px] leading-normal text-ink-soft">{copy.sideHelp}</p>
                <div className="mt-2.5 flex flex-col gap-2.5">
                  {SIDES.map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={side === value}
                      onClick={() => {
                        setSide(value);
                        setError(null);
                      }}
                      className={choiceClass(side === value)}
                    >
                      <span className={dotClass(side === value)} aria-hidden="true" />
                      {value === "peyton" ? copy.sidePeyton : copy.sideLiane}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {attending === "yes" && (
              <div className="mt-6">
                <p id={`${ids}-count`} className={`m-0 ${labelClass}`}>
                  {copy.countLabel}
                </p>
                <p className="mt-1 mb-0 text-[13px] leading-normal text-ink-soft">{copy.countHelp}</p>
                <div role="group" aria-labelledby={`${ids}-count`} className="mt-2.5 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => changePartySize(partySize - 1)}
                    disabled={partySize <= 1}
                    aria-label={copy.fewer}
                    className="size-12 rounded-full border border-field bg-white text-[22px] text-plum disabled:opacity-40"
                  >
                    −
                  </button>
                  <output
                    aria-live="polite"
                    className="min-w-8 text-center font-display text-[28px] text-plum [font-variant-numeric:lining-nums]"
                  >
                    {partySize}
                  </output>
                  <button
                    type="button"
                    onClick={() => changePartySize(partySize + 1)}
                    disabled={partySize >= MAX_PARTY_SIZE}
                    aria-label={copy.more}
                    className="size-12 rounded-full border border-field bg-white text-[22px] text-plum disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {attending &&
              visiblePeople.map((person, index) => {
                const rowLabel = index === 0 ? copy.nameLabel : `${copy.guest} ${index + 1}`;
                return (
                  <fieldset key={index} className={`${index === 0 ? "mt-6" : "mt-5"} border-0 p-0`}>
                    <legend className={labelClass}>{rowLabel}</legend>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      {nameOrder.map((field) => (
                        <input
                          key={field}
                          type="text"
                          name={index === 0 ? field : undefined}
                          autoComplete={
                            index === 0 ? (field === "firstName" ? "given-name" : "family-name") : "off"
                          }
                          aria-label={index === 0 ? fieldLabel(field) : `${rowLabel} – ${fieldLabel(field)}`}
                          placeholder={fieldLabel(field)}
                          value={person[field]}
                          onChange={(e) => updatePerson(index, field, e.target.value)}
                          className={inputClass}
                        />
                      ))}
                    </div>
                  </fieldset>
                );
              })}

            <label htmlFor={`${ids}-contact`} className={`mt-6 block ${labelClass}`}>
              {copy.contactLabel} <span className="font-normal text-ink-soft">{copy.optional}</span>
            </label>
            <input
              id={`${ids}-contact`}
              type="text"
              name="contact"
              autoComplete="tel"
              placeholder={copy.contactPlaceholder}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className={`mt-2 ${inputClass}`}
            />

            <label htmlFor={`${ids}-message`} className={`mt-5 block ${labelClass}`}>
              {copy.messageLabel} <span className="font-normal text-ink-soft">{copy.optional}</span>
            </label>
            <textarea
              id={`${ids}-message`}
              name="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 block w-full resize-y rounded-xl border border-field bg-white px-3.5 py-3 text-base leading-normal text-[#4f3a3f] focus:border-plum focus:outline-2 focus:outline-offset-1 focus:outline-plum/30"
            />

            {/* Left empty by people; bots that fill every field are quietly ignored. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Website
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </label>
            </div>

            {error && (
              <p role="alert" className="mt-5 mb-0 rounded-xl bg-error-bg px-3.5 py-3 text-sm text-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 block min-h-[58px] w-full rounded-full bg-plum text-[17px] font-medium tracking-[0.04em] text-white disabled:opacity-70"
            >
              {status === "sending" ? copy.sending : copy.send}
            </button>
            <p className="mt-3 mb-0 text-center text-[13px] text-ink-soft">{copy.deadline}</p>
          </form>
        )}
      </div>
    </dialog>
  );
}
