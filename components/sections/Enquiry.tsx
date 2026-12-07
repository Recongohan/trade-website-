"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { buyerSchema, supplierSchema, FILE_LIMIT, type BuyerInput, type SupplierInput } from "@/lib/schema";
import { submitEnquiry } from "@/lib/submit";
import FloatingInput from "@/components/ui/FloatingInput";
import { site } from "@/lib/site";

type Tab = "buyer" | "supplier";

function Privacy({ reg, error }: { reg: ReturnType<ReturnType<typeof useForm>["register"]>; error?: string }) {
  return (
    <div>
      <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px]">
        <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#13295E]" {...reg} />
        <span>
          I agree that R Group Global Trade may use these details only to answer this enquiry. We don&apos;t share them or add you to a mailing list.
        </span>
      </label>
      {error && (
        <p className="mt-1 text-sm text-[#b3332b]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Status({ state, onReset }: { state: { ok: boolean; msg: string } | null; onReset: () => void }) {
  if (!state) return null;
  return state.ok ? (
    <div className="rounded-2xl bg-navy-900 p-8 text-white" role="status">
      <p className="font-display text-2xl font-bold">Thank you. Your enquiry is with us.</p>
      <p className="mt-2 text-white/85">We reply within 24 hours on working days, from {site.email}.</p>
      <button onClick={onReset} className="btn btn-gold mt-6">
        Send another
      </button>
    </div>
  ) : (
    <p className="rounded-xl bg-[#fbeceb] px-4 py-3 text-[#8f2a23]" role="alert">
      {state.msg}
    </p>
  );
}

function BuyerForm() {
  const [state, setState] = useState<{ ok: boolean; msg: string } | null>(null);
  const { register, handleSubmit, setValue, watch, reset, formState } = useForm<BuyerInput>({ resolver: zodResolver(buyerSchema), mode: "onBlur" });
  const e = formState.errors;
  useEffect(() => {
    const on = (ev: Event) => setValue("product", (ev as CustomEvent<string>).detail, { shouldValidate: false });
    window.addEventListener("enquiry:prefill", on);
    return () => window.removeEventListener("enquiry:prefill", on);
  }, [setValue]);
  const wa = watch("whatsapp");

  if (state?.ok) return <Status state={state} onReset={() => (reset(), setState(null))} />;
  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (v) => {
        const r = await submitEnquiry("buyer", v);
        setState(r.ok ? { ok: true, msg: "" } : { ok: false, msg: r.error });
      })}
      className="grid gap-7 md:grid-cols-2"
    >
      <FloatingInput label="Company name" autoComplete="organization" error={e.company?.message} {...register("company")} />
      <FloatingInput label="Country" autoComplete="country-name" error={e.country?.message} {...register("country")} />
      <FloatingInput label="Product" error={e.product?.message} {...register("product")} />
      <FloatingInput label="Quantity" hint="For example: 2 × 40 ft containers, or 5,000 pieces" error={e.quantity?.message} {...register("quantity")} />
      <FloatingInput label="Email" type="email" autoComplete="email" error={e.email?.message} {...register("email")} />
      <FloatingInput label="WhatsApp (optional)" type="tel" autoComplete="tel" error={e.whatsapp?.message} {...register("whatsapp")} />
      {wa ? (
        <label className="flex min-h-11 items-start gap-3 text-[15px] md:col-span-2">
          <input type="checkbox" className="mt-1 h-5 w-5 accent-[#13295E]" {...register("whatsappConsent")} />
          <span>
            You may contact me on WhatsApp about this enquiry.
            {e.whatsappConsent && (
              <span className="block text-sm text-[#b3332b]" role="alert">
                {e.whatsappConsent.message}
              </span>
            )}
          </span>
        </label>
      ) : null}
      <FloatingInput label="Requirements (optional)" multiline className="md:col-span-2" hint="Specifications, packaging, target price, delivery port" {...register("requirements")} />
      <div className="md:col-span-2">
        <Privacy reg={register("privacy") as never} error={e.privacy?.message} />
      </div>
      <div className="flex flex-wrap items-center gap-5 md:col-span-2">
        <button type="submit" disabled={formState.isSubmitting} className="btn btn-primary disabled:opacity-60">
          {formState.isSubmitting ? "Sending…" : "Send buyer enquiry"}
        </button>
        <Status state={state} onReset={() => setState(null)} />
      </div>
    </form>
  );
}

function SupplierForm() {
  const [state, setState] = useState<{ ok: boolean; msg: string } | null>(null);
  const [fileErr, setFileErr] = useState<string | null>(null);
  const [files, setFiles] = useState<Record<string, FileList | undefined>>({});
  const { register, handleSubmit, reset, formState } = useForm<SupplierInput>({ resolver: zodResolver(supplierSchema), mode: "onBlur" });
  const e = formState.errors;

  const pick = (key: string) => (ev: React.ChangeEvent<HTMLInputElement>) => {
    const next = { ...files, [key]: ev.target.files ?? undefined };
    const total = Object.values(next).flatMap((l) => (l ? Array.from(l) : [])).reduce((n, f) => n + f.size, 0);
    setFileErr(total > FILE_LIMIT ? "Files must total 5 MB or less. Send larger catalogues by email." : null);
    setFiles(next);
  };

  if (state?.ok) return <Status state={state} onReset={() => (reset(), setFiles({}), setState(null))} />;
  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (v) => {
        if (fileErr) return;
        const r = await submitEnquiry("supplier", v, files);
        setState(r.ok ? { ok: true, msg: "" } : { ok: false, msg: r.error });
      })}
      className="grid gap-7 md:grid-cols-2"
    >
      <FloatingInput label="Company name" autoComplete="organization" error={e.company?.message} {...register("company")} />
      <FloatingInput label="City and state" error={e.location?.message} {...register("location")} />
      <FloatingInput label="Contact name and phone or email" error={e.contact?.message} {...register("contact")} />
      <FloatingInput label="Products you supply" error={e.products?.message} {...register("products")} />
      <fieldset className="md:col-span-2">
        <legend className="text-[15px] font-semibold text-navy-900">You are a</legend>
        <div className="mt-2 flex gap-3">
          {(["manufacturer", "trader"] as const).map((k) => (
            <label key={k} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-mist px-5 has-[:checked]:bg-navy-900 has-[:checked]:text-white">
              <input type="radio" value={k} className="sr-only" {...register("kind")} />
              {k === "manufacturer" ? "Manufacturer" : "Trader"}
            </label>
          ))}
        </div>
        {e.kind && (
          <p className="mt-1 text-sm text-[#b3332b]" role="alert">
            {e.kind.message}
          </p>
        )}
      </fieldset>
      <FloatingInput label="Capacity, MOQ and lead time (optional)" multiline className="md:col-span-2" hint="For example: 20,000 pcs a month, MOQ 500, 30 days" {...register("capacity")} />
      {(
        [
          ["certifications", "Certifications (optional)"],
          ["catalogue", "Catalogue (optional)"],
        ] as const
      ).map(([k, label]) => (
        <label key={k} className="block">
          <span className="text-[15px] font-semibold text-navy-900">{label}</span>
          <input
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={pick(k)}
            aria-describedby="file-limit"
            className="mt-2 block w-full text-[15px] file:mr-4 file:min-h-11 file:rounded-full file:border-0 file:bg-mist file:px-5 file:font-semibold file:text-navy-900 hover:file:bg-line"
          />
        </label>
      ))}
      <p id="file-limit" className={`-mt-4 text-sm md:col-span-2 ${fileErr ? "text-[#b3332b]" : "text-ink/65"}`} role={fileErr ? "alert" : undefined}>
        {fileErr ?? "PDF, JPG or PNG, up to 5 MB in total."}
      </p>
      <div className="md:col-span-2">
        <Privacy reg={register("privacy") as never} error={e.privacy?.message} />
      </div>
      <div className="flex flex-wrap items-center gap-5 md:col-span-2">
        <button type="submit" disabled={formState.isSubmitting} className="btn btn-primary disabled:opacity-60">
          {formState.isSubmitting ? "Sending…" : "Register as a supplier"}
        </button>
        <Status state={state} onReset={() => setState(null)} />
      </div>
    </form>
  );
}

export default function Enquiry() {
  const [tab, setTab] = useState<Tab>("buyer");
  useEffect(() => {
    const on = () => setTab("buyer");
    window.addEventListener("enquiry:prefill", on);
    return () => window.removeEventListener("enquiry:prefill", on);
  }, []);
  const tabs: [Tab, string][] = [
    ["buyer", "I'm buying from India"],
    ["supplier", "I'm an Indian supplier"],
  ];
  return (
    <section id="enquiry" className="section bg-mist">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]" data-reveal-group>
        <div>
          <div className="gold-bar mb-8" />
          <h2 className="text-[clamp(2.3rem,4.4vw,3.8rem)] font-bold text-navy-900" data-reveal>
            Tell us what you need.
          </h2>
          <p className="mt-6 text-lg" data-reveal>
            Buyers get a reply with suppliers, samples or a quote. Suppliers get a call to talk about export orders. We ask only for what we need
            to answer.
          </p>
        </div>
        <div className="rounded-3xl bg-white p-6 md:p-10" data-reveal>
          <div role="tablist" aria-label="Enquiry type" className="flex gap-2 rounded-full bg-mist p-1.5">
            {tabs.map(([id, label]) => (
              <button
                key={id}
                role="tab"
                id={`tab-${id}`}
                aria-selected={tab === id}
                aria-controls={`panel-${id}`}
                onClick={() => setTab(id)}
                className={`min-h-11 flex-1 rounded-full px-4 text-[15px] font-semibold transition-colors ${tab === id ? "bg-navy-900 text-white" : "text-navy-900 hover:bg-white"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="mt-10">
            {tab === "buyer" ? <BuyerForm /> : <SupplierForm />}
          </div>
        </div>
      </div>
    </section>
  );
}
