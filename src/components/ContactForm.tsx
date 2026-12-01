import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Check, CircleAlert, LoaderCircle, Lock, Plug, Send } from "lucide-react";
import { projectTypes } from "@/data/site";
import {
  ContactNotConfiguredError,
  isContactConfigured,
  submitContact,
  validateContact,
  type ContactErrors,
  type ContactFields,
} from "@/lib/contact";
import { buttonClass } from "./ui/Button";
import { cn } from "@/utils/cn";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

const emptyFields: ContactFields = { name: "", email: "", phone: "", company: "", projectType: "", message: "" };

const controlClass =
  "block w-full min-h-12 rounded-xl border bg-card px-4 py-3 text-[1rem] text-fg placeholder:text-fg-muted/80 transition-colors duration-200 focus:border-brand focus:outline-2 focus:outline-offset-2 focus:outline-brand";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined; className: string }) => ReactNode;
  className?: string;
}

function Field({ id, label, required, error, hint, children, className }: FieldProps) {
  const describedBy = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-[0.9375rem] font-semibold tracking-tight text-fg">
        <span>
          {label}
          {required && (
            <span aria-hidden className="ml-1 text-accent">
              *
            </span>
          )}
        </span>
        {!required && <span className="t-mono font-normal text-fg-muted">Optional</span>}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy,
        className: cn(controlClass, error ? "border-error" : "border-line-strong hover:border-fg"),
      })}
      {hint && !error && (
        <p id={`${id}-hint`} className="t-small mt-2 text-fg-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="t-small mt-2 flex items-start gap-2 font-medium text-error">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const uid = useId();
  const [fields, setFields] = useState<ContactFields>(emptyFields);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentName, setSentName] = useState("");
  const [trap, setTrap] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const update =
    (key: keyof ContactFields) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setFields((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
      setStatus((prev) => (prev === "error" || prev === "unconfigured" ? "idle" : prev));
    };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    // Validate on submit, not on blur: blur-time errors shift the layout and can swallow the submit click.
    const found = validateContact(fields);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof ContactFields)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Honeypot: real visitors never fill this hidden field.
    if (trap) return;

    setStatus("submitting");
    try {
      await submitContact({
        name: fields.name.trim(),
        email: fields.email.trim(),
        phone: fields.phone.trim(),
        company: fields.company.trim(),
        projectType: fields.projectType,
        message: fields.message.trim(),
        submittedAt: new Date().toISOString(),
        source: window.location.href,
      });
      setSentName(fields.name.trim().split(" ")[0]);
      setFields(emptyFields);
      setStatus("success");
    } catch (error) {
      setStatus(error instanceof ContactNotConfiguredError ? "unconfigured" : "error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-3xl border border-success/25 bg-success-soft/60 p-8 outline-none sm:p-10"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-success text-on-inverse">
          <Check aria-hidden className="size-6" strokeWidth={2.5} />
        </span>
        <h2 className="t-h3 mt-6 text-fg">Thank you{sentName ? `, ${sentName}` : ""}. Your message is sent.</h2>
        <p className="mt-3 max-w-md text-fg-secondary">I’ll reply to the email address you shared.</p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClass("secondary", "mt-8")}>
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";
  const id = (name: string) => `${uid}-${name}`;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
      className="rounded-3xl border border-line bg-card p-6 shadow-card sm:p-9"
    >
      {!isContactConfigured && (
        <p className="mb-7 flex items-start gap-3 rounded-xl border border-dashed border-warning/50 bg-warning-soft/60 p-4 text-[0.9375rem] text-fg">
          <Plug aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
          <span>
            <strong className="font-semibold">Setup needed.</strong> This form is not connected to a database yet, so messages can’t be
            delivered. Connect it in <code className="t-mono">src/lib/contact.ts</code>.
          </span>
        </p>
      )}

      <p className="t-small mb-6 text-fg-muted">
        <span aria-hidden className="text-accent">*</span> Required
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("name")} label="Name" required error={errors.name}>
          {(props) => (
            <input
              {...props}
              name="name"
              type="text"
              autoComplete="name"
              required
              value={fields.name}
              onChange={update("name")}
            />
          )}
        </Field>

        <Field id={id("email")} label="Email" required error={errors.email}>
          {(props) => (
            <input
              {...props}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={fields.email}
              onChange={update("email")}
            />
          )}
        </Field>

        <Field id={id("phone")} label="Phone number" error={errors.phone}>
          {(props) => (
            <input
              {...props}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={fields.phone}
              onChange={update("phone")}
            />
          )}
        </Field>

        <Field id={id("company")} label="Company / role">
          {(props) => (
            <input
              {...props}
              name="company"
              type="text"
              autoComplete="organization"
              value={fields.company}
              onChange={update("company")}
            />
          )}
        </Field>

        <Field id={id("projectType")} label="Project type" className="sm:col-span-2">
          {(props) => (
            <select {...props} name="projectType" value={fields.projectType} onChange={update("projectType")}>
              <option value="">Select one</option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field
          id={id("message")}
          label="Message"
          error={errors.message}
          hint="What are you building or hiring for, and what is making it hard?"
          className="sm:col-span-2"
        >
          {(props) => (
            <textarea
              {...props}
              name="message"
              rows={5}
              value={fields.message}
              onChange={update("message")}
              className={cn(props.className, "min-h-36 resize-y")}
            />
          )}
        </Field>
      </div>

      {/* Honeypot for bots. Hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>

      <div aria-live="assertive" className="mt-6 empty:mt-0">
        {status === "error" && (
          <p role="alert" className="flex items-start gap-3 rounded-xl border border-error/30 bg-error-soft p-4 text-[0.9375rem] text-fg">
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-error" />
            <span>
              <strong className="font-semibold">Your message didn’t send.</strong> Your details are still in the form. Check your
              connection and try again, or use one of the other contact options on this page.
            </span>
          </p>
        )}
        {status === "unconfigured" && (
          <p role="alert" className="flex items-start gap-3 rounded-xl border border-warning/40 bg-warning-soft p-4 text-[0.9375rem] text-fg">
            <Plug aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
            <span>
              <strong className="font-semibold">Not sent.</strong> This form isn’t connected to an inbox yet, so your message was not
              delivered or stored. Your details are still in the form.
            </span>
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className={buttonClass("primary", "w-full px-7 disabled:translate-y-0 disabled:cursor-progress disabled:bg-brand-2 disabled:shadow-none sm:w-auto")}
        >
          {submitting ? (
            <>
              <LoaderCircle aria-hidden className="animate-spin-slow size-4" />
              Sending…
            </>
          ) : (
            <>
              Start a conversation
              <Send aria-hidden className="size-4 transition-transform duration-300 ease-soft group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </>
          )}
        </button>
        <p className="t-small flex max-w-xs items-start gap-2 text-fg-muted">
          <Lock aria-hidden className="mt-1 size-3.5 shrink-0" />
          Your details are used only to reply to you. They are never shared, sold, or shown publicly.
        </p>
      </div>
    </form>
  );
}
