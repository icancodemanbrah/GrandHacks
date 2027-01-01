"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { forms, links, overlay, panels, sponsors } from "../content";
import { check, limits, methods, type Kind, type Method, type Problems } from "../lib/messages";
import { CheckIcon, MailIcon } from "./icons";

export type Draft = {
  name: string;
  role: string;
  organization: string;
  linkedin: string;
  method: Method;
  reach: Record<Method, string>;
  message: string;
};

export const blankDraft: Draft = {
  name: "",
  role: "",
  organization: "",
  linkedin: "",
  method: "email",
  reach: { email: "", phone: "", other: "" },
  message: "",
};

const inputType = { email: "email", phone: "tel", other: "text" } as const;
const autoFill = { email: "email", phone: "tel", other: "off" } as const;
const order = ["name", "organization", "linkedin", "role", "reach", "supports", "message"] as const;
const panelOf = { contact: panels.Contact, sponsor: panels.Sponsorship, judge: panels.Judging };

const inputCls =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors hover:border-foreground/30 focus:border-highlight focus:outline-none aria-[invalid=true]:border-[var(--danger)]";

function Field({
  id,
  label,
  note,
  problem,
  children,
}: {
  id: string;
  label: string;
  note?: string;
  problem?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="msgField space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
        {note && <span className="font-normal text-muted-foreground"> {note}</span>}
      </label>
      {children}
      {problem && (
        <p className="text-xs font-medium text-[var(--danger)]" id={id + "-problem"}>
          {problem}
        </p>
      )}
    </div>
  );
}

export function MessageForm({
  kind,
  draft,
  setDraft,
  picks,
  setPicks,
  onDone,
}: {
  kind: Kind;
  draft: Draft;
  setDraft: (next: (was: Draft) => Draft) => void;
  picks: string[];
  setPicks: (next: (was: string[]) => string[]) => void;
  onDone: () => void;
}) {
  const panel = panelOf[kind];
  const [phase, setPhase] = useState<"editing" | "sending" | "sent" | "failed">("editing");
  const [tried, setTried] = useState(false);
  const [told, setTold] = useState<Problems>({});
  const [failure, setFailure] = useState("");
  const [by, setBy] = useState("");

  const form = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const send = useRef<HTMLButtonElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const tall = useRef(0);

  const id = (field: string) => `${kind}-${field}`;
  const reach = { method: draft.method, value: draft.reach[draft.method] };
  const { value, problems: found } = check(
    kind === "contact"
      ? { kind, name: draft.name, role: draft.role, reach, message: draft.message }
      : kind === "judge"
        ? { kind, name: draft.name, organization: draft.organization, linkedin: draft.linkedin, reach, message: draft.message }
        : { kind, name: draft.name, organization: draft.organization, reach, supports: picks, message: draft.message },
  );

  const problems: Problems = { ...told, ...(tried ? found : {}) };
  const flag = (field: keyof Problems, also?: string) => ({
    "aria-invalid": problems[field] ? true : undefined,
    "aria-describedby": [problems[field] && id(field) + "-problem", also].filter(Boolean).join(" ") || undefined,
  });

  const edit = (change: Partial<Draft>) => {
    setTold({});
    setDraft((was) => ({ ...was, ...change }));
  };

  const toggle = (chip: string) =>
    setPicks((was) => sponsors.chips.filter((c) => (c === chip ? !was.includes(c) : was.includes(c))));

  const count = draft.message.trim().length;

  useEffect(() => {
    if (phase === "failed") send.current?.focus();
    if (phase === "sent") thanks.current?.focus();
  }, [phase]);

  useLayoutEffect(() => {
    if (phase !== "sent" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = thanks.current?.closest("dialog");
    if (!card || !tall.current) return;
    card.animate(
      { height: [tall.current + "px", card.offsetHeight + "px"] },
      { duration: 360, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
    );
  }, [phase]);

  function focusFirst(p: Problems) {
    const first = order.find((f) => p[f]);
    const field = form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
    field?.focus({ preventScroll: true });
    field?.closest(".msgField, .msgGroup")?.scrollIntoView({ block: "nearest" });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (phase === "sending") return;
    setTried(true);
    if (!value) return focusFirst(found);
    setPhase("sending");
    try {
      const res = await fetch("/api/messages/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...value, website: trap.current?.value ?? "" }),
      });
      if (res.ok) {
        setBy(value.reach.method === "other" ? value.reach.value : forms.by[value.reach.method]);
        tall.current = form.current?.closest("dialog")?.offsetHeight ?? 0;
        setPhase("sent");
        setDraft(() => blankDraft);
        return;
      }
      const answer = await res.json().catch(() => null);
      if (res.status === 400 && answer?.problems) {
        setTold(answer.problems);
        setPhase("editing");
        return focusFirst(answer.problems);
      }
      setFailure(
        res.status === 503 ? forms.failed.setup : res.status === 429 ? forms.failed.busy : forms.failed.server,
      );
    } catch {
      setFailure(forms.failed.network);
    }
    setPhase("failed");
  }

  if (phase === "sent") {
    return (
      <div className="space-y-4 py-4 text-center">
        <span
          aria-hidden="true"
          className="mx-auto inline-grid size-12 place-items-center rounded-full border border-highlight/30 bg-highlight/10 text-highlight"
        >
          <CheckIcon className="size-6" />
        </span>
        <h2 id="dialog-title" ref={thanks} tabIndex={-1} className="text-2xl font-medium tracking-tight text-foreground">
          {forms.thanks}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{forms.back(by)}</p>
        <div className="pt-2">
          <button
            type="button"
            onClick={onDone}
            className="pressable inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            {forms.done}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={form} className="space-y-5" noValidate onSubmit={submit} aria-busy={phase === "sending"}>
      <div className="space-y-2 pr-10">
        <h2 id="dialog-title" className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
          {panel.title}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{panel.text}</p>
        {kind === "contact" && links.contact && (
          <a
            href={links.contact}
            className="soft-underline inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
          >
            <MailIcon className="size-3.5" />
            {overlay.email}
          </a>
        )}
      </div>

      <Field
        id={id("name")}
        label={kind === "contact" ? forms.name : forms.yourName}
        note={kind === "contact" ? forms.optional : undefined}
        problem={problems.name}
      >
        <input
          id={id("name")}
          data-field="name"
          type="text"
          autoComplete="name"
          maxLength={limits.name}
          required={kind !== "contact"}
          value={draft.name}
          onChange={(e) => edit({ name: e.target.value })}
          className={inputCls}
          {...flag("name")}
        />
      </Field>

      {kind !== "contact" && (
        <Field
          id={id("organization")}
          label={kind === "judge" ? forms.work : forms.organization}
          problem={problems.organization}
        >
          <input
            id={id("organization")}
            data-field="organization"
            type="text"
            autoComplete={kind === "judge" ? "organization-title" : "organization"}
            placeholder={kind === "judge" ? forms.workHint : undefined}
            maxLength={limits.organization}
            required
            value={draft.organization}
            onChange={(e) => edit({ organization: e.target.value })}
            className={inputCls}
            {...flag("organization")}
          />
        </Field>
      )}

      {kind === "judge" && (
        <Field id={id("linkedin")} label={forms.linkedin} note={forms.optional} problem={problems.linkedin}>
          <input
            id={id("linkedin")}
            data-field="linkedin"
            type="url"
            inputMode="url"
            autoComplete="url"
            spellCheck={false}
            placeholder={forms.linkedinHint}
            maxLength={limits.linkedin}
            value={draft.linkedin}
            onChange={(e) => edit({ linkedin: e.target.value })}
            className={inputCls}
            {...flag("linkedin")}
          />
        </Field>
      )}

      {kind === "contact" && (
        <fieldset className="msgGroup space-y-2 border-0 p-0">
          <legend className="text-sm font-medium text-foreground">{forms.role}</legend>
          <div className="flex flex-wrap gap-2">
            {forms.roles.map((role, i) => {
              const checked = draft.role === role;
              return (
                <label
                  key={role}
                  className={`pressable inline-flex min-h-9 cursor-pointer items-center rounded-full border px-3.5 text-xs font-medium transition-colors ${
                    checked
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <input
                    type="radio"
                    name={id("role")}
                    data-field={i === 0 ? "role" : undefined}
                    required
                    checked={checked}
                    onChange={() => edit({ role })}
                    className="sr-only"
                    {...flag("role")}
                  />
                  {role}
                </label>
              );
            })}
          </div>
          {problems.role && (
            <p className="text-xs font-medium text-[var(--danger)]" id={id("role") + "-problem"}>
              {problems.role}
            </p>
          )}
        </fieldset>
      )}

      <fieldset className="msgGroup space-y-3 border-0 p-0">
        <legend className="text-sm font-medium text-foreground">{forms.reach}</legend>
        <div className="flex flex-wrap gap-2">
          {methods.map((method) => {
            const checked = draft.method === method;
            return (
              <label
                key={method}
                className={`pressable inline-flex min-h-9 cursor-pointer items-center rounded-full border px-3.5 text-xs font-medium transition-colors ${
                  checked
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <input
                  type="radio"
                  name={id("method")}
                  checked={checked}
                  onChange={() => edit({ method })}
                  className="sr-only"
                />
                {forms.methods[method]}
              </label>
            );
          })}
        </div>
        <Field id={id("reach")} label={forms.reachLabel[draft.method]} problem={problems.reach}>
          <input
            key={draft.method}
            id={id("reach")}
            data-field="reach"
            type={inputType[draft.method]}
            inputMode={draft.method === "phone" ? "tel" : draft.method === "email" ? "email" : undefined}
            autoComplete={autoFill[draft.method]}
            spellCheck={false}
            placeholder={forms.reachHint[draft.method]}
            maxLength={limits[draft.method]}
            required
            value={draft.reach[draft.method]}
            onChange={(e) => edit({ reach: { ...draft.reach, [draft.method]: e.target.value } })}
            className={inputCls}
            {...flag("reach")}
          />
        </Field>
      </fieldset>

      {kind === "sponsor" && (
        <fieldset className="msgGroup space-y-2 border-0 p-0">
          <legend className="text-sm font-medium text-foreground">
            {forms.supports}
            <span className="font-normal text-muted-foreground"> {forms.optional}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {sponsors.chips.map((chip) => {
              const checked = picks.includes(chip);
              return (
                <label
                  key={chip}
                  className={`pressable inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                    checked
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(chip)}
                    className="sr-only"
                    {...flag("supports")}
                  />
                  {checked && <CheckIcon className="size-3" />}
                  {chip}
                </label>
              );
            })}
          </div>
          {problems.supports && (
            <p className="text-xs font-medium text-[var(--danger)]" id={id("supports") + "-problem"}>
              {problems.supports}
            </p>
          )}
        </fieldset>
      )}

      <Field
        id={id("message")}
        label={forms.message}
        note={kind !== "contact" ? forms.optional : undefined}
        problem={problems.message}
      >
        <textarea
          id={id("message")}
          data-field="message"
          rows={4}
          required={kind === "contact"}
          value={draft.message}
          onChange={(e) => edit({ message: e.target.value })}
          className={`${inputCls} resize-y`}
          {...flag("message", id("count"))}
        />
        <p className="flex items-center justify-between text-xs text-muted-foreground" id={id("count")}>
          <span>{kind === "contact" ? forms.shortest : ""}</span>
          <span className={count > limits.message ? "font-medium text-[var(--danger)]" : "font-mono tabular-nums"}>
            {count.toLocaleString("en-US")} / {limits.message.toLocaleString("en-US")}
          </span>
        </p>
      </Field>

      {/* Honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={id("website")}>{forms.trap}</label>
        <input ref={trap} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {phase === "failed" && (
        <p className="rounded-xl border border-[var(--danger)]/30 bg-[var(--danger)]/10 px-4 py-3 text-sm font-medium text-[var(--danger)]" role="alert">
          {failure}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          ref={send}
          type="submit"
          disabled={phase === "sending"}
          className="pressable inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
        >
          {phase === "sending" ? forms.sending : phase === "failed" ? forms.retry : forms.send}
        </button>
        <p className="text-xs text-muted-foreground">
          {kind === "judge" ? forms.judgePrivacy : forms.privacy}
        </p>
      </div>
    </form>
  );
}
