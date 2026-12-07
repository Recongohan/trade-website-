export type SubmitResult = { ok: true } | { ok: false; error: string };

export async function submitEnquiry(type: "buyer" | "supplier" | "message", values: Record<string, unknown>, files?: Record<string, FileList | undefined>): Promise<SubmitResult> {
  const fd = new FormData();
  fd.set("type", type);
  for (const [k, v] of Object.entries(values)) if (v !== undefined && v !== null && !(v instanceof FileList)) fd.set(k, String(v));
  for (const [k, list] of Object.entries(files ?? {})) if (list) Array.from(list).forEach((f) => fd.append(k, f));
  try {
    const res = await fetch("/api/enquiry", { method: "POST", body: fd });
    const body = await res.json().catch(() => ({}));
    return res.ok ? { ok: true } : { ok: false, error: body.error ?? "Something went wrong. Please try WhatsApp or email." };
  } catch {
    return { ok: false, error: "You seem to be offline. Your answers are still here; try again when you're connected." };
  }
}
