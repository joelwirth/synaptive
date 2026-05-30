import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { sendContactEmail } from "@/lib/contact.functions";

const schema = z.object({
  firstName: z.string().trim().min(1, "Vorname ist erforderlich").max(80),
  lastName: z.string().trim().min(1, "Name ist erforderlich").max(80),
  email: z.string().trim().email("Ungültige E-Mail").max(160),
  phone: z.string().trim().min(4, "Telefonnummer ist erforderlich").max(40),
  company: z.string().trim().max(120).optional(),
  position: z.string().trim().max(120).optional(),
  message: z.string().trim().min(1, "Nachricht ist erforderlich").max(2000),
});

type FormState = z.infer<typeof schema>;

const initial: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  position: "",
  message: "",
};

export function ContactForm() {
  const [data, setData] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const send = useServerFn(sendContactEmail);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof FormState;
        if (!fieldErrors[k]) fieldErrors[k] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await send({ data: parsed.data });
      toast.success("Nachricht gesendet — wir melden uns bald.");
      setData(initial);
      setSent(true);
    } catch (err) {
      console.error(err);
      toast.error("Senden fehlgeschlagen. Bitte später nochmals versuchen.");
    } finally {
      setLoading(false);
    }
  }

  const inputCls =
    "w-full bg-transparent border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors";
  const labelCls = "text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block";

  if (sent) {
    return (
      <div className="w-full max-w-2xl border border-primary/40 bg-primary/5 p-8 md:p-10">
        <div className="text-xs uppercase tracking-[0.25em] text-primary mb-3">Nachricht gesendet</div>
        <h3 className="text-2xl md:text-3xl font-light text-foreground mb-3">Danke — wir haben Ihre Anfrage erhalten.</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Wir melden uns innerhalb von 24 Stunden bei Ihnen zurück.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="inline-flex items-center gap-3 border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors"
        >
          Weitere Nachricht senden
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-2xl space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls} htmlFor="firstName">Vorname *</label>
          <input
            id="firstName"
            className={inputCls}
            value={data.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            disabled={loading}
          />
          {errors.firstName && <p className="text-xs text-destructive mt-1">{errors.firstName}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="lastName">Name *</label>
          <input
            id="lastName"
            className={inputCls}
            value={data.lastName}
            onChange={(e) => update("lastName", e.target.value)}
            disabled={loading}
          />
          {errors.lastName && <p className="text-xs text-destructive mt-1">{errors.lastName}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="email">E-Mail *</label>
          <input
            id="email"
            type="email"
            className={inputCls}
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            disabled={loading}
          />
          {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="phone">Telefon *</label>
          <input
            id="phone"
            type="tel"
            className={inputCls}
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            disabled={loading}
          />
          {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label className={labelCls} htmlFor="company">Unternehmen</label>
          <input
            id="company"
            className={inputCls}
            value={data.company}
            onChange={(e) => update("company", e.target.value)}
            disabled={loading}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="position">Position</label>
          <input
            id="position"
            className={inputCls}
            value={data.position}
            onChange={(e) => update("position", e.target.value)}
            disabled={loading}
          />
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="message">Nachricht *</label>
        <textarea
          id="message"
          rows={5}
          className={inputCls}
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          disabled={loading}
        />
        {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-3 border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors disabled:opacity-50"
      >
        {loading ? "Senden…" : "Nachricht senden"}
        <span className="grid place-items-center w-5 h-5 bg-primary text-primary-foreground">
          {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <ArrowRight className="w-3 h-3" />}
        </span>
      </button>
    </form>
  );
}
