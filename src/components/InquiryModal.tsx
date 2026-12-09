import { useEffect, useMemo, useRef, useState } from "react";
import { cakes, type Cake } from "../data";
import CakeArt from "./CakeArt";
import Arrow from "./Arrow";

interface Props {
  open: boolean;
  cake: Cake | "bespoke" | null;
  onClose: () => void;
}

type Status = "idle" | "sending" | "done";

interface FormState {
  name: string;
  email: string;
  phone: string;
  cake: string;
  date: string;
  occasion: string;
  message: string;
}

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  cake: "",
  date: "",
  occasion: "",
  message: "",
};

const occasions = [
  "Birthday",
  "Anniversary",
  "Wedding",
  "Celebration",
  "Just because",
];

export default function InquiryModal({ open, cake, onClose }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<string[]>([]);
  const [reference, setReference] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const selected = useMemo(
    () => cakes.find((item) => item.id === form.cake) ?? null,
    [form.cake],
  );

  useEffect(() => {
    if (!open) return;
    setStatus("idle");
    setErrors([]);
    setForm((current) => ({
      ...current,
      cake:
        cake === "bespoke"
          ? "bespoke"
          : (cake?.id ?? current.cake ?? cakes[0].id),
    }));
    restoreFocus.current = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;

    const focusTimer = window.setTimeout(() => {
      firstFieldRef.current?.focus({ preventScroll: true });
    }, 80);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      restoreFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, cake]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose]);

  useEffect(() => {
    if (status !== "done") return;
    panelRef.current?.scrollTo({ top: 0 });
    const timerId = window.setTimeout(() => {
      successRef.current?.focus({ preventScroll: true });
    }, 60);
    return () => window.clearTimeout(timerId);
  }, [status]);

  useEffect(() => {
    if (!open) {
      setStatus("idle");
      setErrors([]);
      if (timer.current) window.clearTimeout(timer.current);
    }
  }, [open]);

  const update =
    (field: keyof FormState) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
      if (errors.length) setErrors([]);
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: string[] = [];
    if (form.name.trim().length < 2) next.push("Please add your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.push("A valid email keeps us in touch.");
    if (!form.date) next.push("Pick a date — even a rough one.");
    if (next.length) {
      setErrors(next);
      return;
    }
    setErrors([]);
    setStatus("sending");
    timer.current = window.setTimeout(() => {
      setReference(
        `MV-${new Date().getFullYear()}-${String(
          Math.floor(1000 + Math.random() * 9000),
        )}`,
      );
      setStatus("done");
    }, 900);
  };

  if (!open) return null;

  return (
    <div className="modal" role="presentation">
      <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />

      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
        ref={panelRef}
      >
        <button
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close inquiry"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {status === "done" ? (
          <div className="modal-success">
            <span className="modal-success-mark" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1" />
                <path
                  d="M15 24.5l6.2 6L33 17.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <p className="eyebrow">Request received</p>
            <h3 id="inquiry-title" ref={successRef} tabIndex={-1}>
              Consider it <em>begun.</em>
            </h3>
            <p className="modal-success-copy">
              Thank you{form.name ? `, ${form.name.split(" ")[0]}` : ""}. We
              will write to <strong>{form.email}</strong> within one working day
              to confirm the details and the final price.
            </p>
            <div className="modal-receipt">
              <span>Reference</span>
              <strong>{reference}</strong>
              <span>Cake</span>
              <strong>{selected?.name ?? "To be decided"}</strong>
              <span>Date</span>
              <strong>{form.date}</strong>
            </div>
            <button className="btn btn--solid" type="button" onClick={onClose}>
              Back to the atelier
              <Arrow />
            </button>
          </div>
        ) : (
          <>
            <div className="modal-head">
              <p className="eyebrow">
                <span className="eyebrow-mark" aria-hidden="true" />
                Inquiry · Baked to order
              </p>
              <h3 id="inquiry-title">
                Tell us about <em>the occasion.</em>
              </h3>
              <p>
                A few details and we&apos;ll reply within one working day with
                availability and price. Nothing is confirmed until you say so.
              </p>
            </div>

            <form className="modal-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="inquiry-cake">Your cake</label>
                <div className="select-wrap">
                  <select
                    id="inquiry-cake"
                    value={form.cake}
                    onChange={update("cake")}
                  >
                    {cakes.map((item) => (
                      <option value={item.id} key={item.id}>
                        {item.name}
                      </option>
                    ))}
                    <option value="bespoke">Something bespoke</option>
                  </select>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path
                      d="M3.5 6l4.5 4.5L12.5 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {selected && (
                <div className="modal-flavour" aria-hidden="true">
                  <div className="modal-flavour-disc">
                    <CakeArt variant={selected.id} />
                  </div>
                  <div>
                    <strong>{selected.name}</strong>
                    <span>
                      {selected.serves} · {selected.notes.join(" · ")}
                    </span>
                  </div>
                </div>
              )}

              <div className="field-row">
                <div className="field">
                  <label htmlFor="inquiry-name">Name</label>
                  <input
                    id="inquiry-name"
                    ref={firstFieldRef}
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Ada Lovelace"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="inquiry-email">Email</label>
                  <input
                    id="inquiry-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="ada@example.com"
                    required
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="inquiry-phone">
                    Phone <span>optional</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+91 98490 00000"
                  />
                </div>
                <div className="field">
                  <label htmlFor="inquiry-date">Collection date</label>
                  <input
                    id="inquiry-date"
                    type="date"
                    value={form.date}
                    onChange={update("date")}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="inquiry-occasion">Occasion</label>
                <div className="chip-choices">
                  {occasions.map((occasion) => (
                    <button
                      type="button"
                      key={occasion}
                      className={`choice${
                        form.occasion === occasion ? " is-active" : ""
                      }`}
                      onClick={() =>
                        setForm((current) => ({
                          ...current,
                          occasion:
                            current.occasion === occasion ? "" : occasion,
                        }))
                      }
                      aria-pressed={form.occasion === occasion}
                    >
                      {occasion}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label htmlFor="inquiry-message">
                  Anything we should know? <span>optional</span>
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Flavour notes, allergies, number of guests, a message on top…"
                />
              </div>

              {errors.length > 0 && (
                <div className="form-errors" role="alert">
                  {errors.map((error) => (
                    <span key={error}>{error}</span>
                  ))}
                </div>
              )}

              <div className="modal-foot">
                <p>
                  No payment now. We&apos;ll confirm by email before anything is
                  baked.
                </p>
                <button
                  className="btn btn--solid"
                  type="submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending…" : "Send inquiry"}
                  <Arrow />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
