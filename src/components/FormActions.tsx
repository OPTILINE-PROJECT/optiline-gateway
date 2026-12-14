import { Button } from "@/components/ui/button";

/** One real checkbox and submit button: pinned while a long form scrolls, or inline right under a compact form. */
export function FormActions({ busy, action, inline = false }: { busy: boolean; action: string; inline?: boolean }) {
  return (
    <div
      className={
        inline
          ? "relative rounded-xl border-2 border-accent/50 bg-accent/8 p-4"
          : "form-actions fixed inset-x-3 z-40 mx-auto max-w-6xl rounded-lg border border-line bg-card p-3 shadow-elevate sm:inset-x-6"
      }
    >
      {/* Honeypot: invisible to humans, filled by bots — rejected server-side. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <label
          className={`flex min-w-0 items-start gap-2 leading-relaxed ${
            inline ? "text-sm font-medium text-foreground sm:text-[15px]" : "text-xs text-muted-foreground sm:text-sm"
          }`}
        >
          <input type="checkbox" name="consent" required className={`mt-0.5 shrink-0 accent-primary ${inline ? "size-5" : "size-4"}`} />
          <span className="min-w-0">I agree to be contacted by Optiline Mada regarding my request.</span>
        </label>
        <Button type="submit" disabled={busy} className={`h-auto min-h-11 min-w-0 whitespace-normal px-5 py-2.5 ${inline ? "px-7 text-[15px] font-bold shadow-elevate" : ""}`}>{busy ? "Sending…" : action}</Button>
      </div>
    </div>
  );
}