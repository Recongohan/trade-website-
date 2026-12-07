import { z } from "zod";

const text = (max: number) => z.string().trim().max(max);
const required = (label: string, max = 120) => text(max).min(1, `Please enter ${label}.`);

export const buyerSchema = z.object({
  company: required("your company name"),
  country: required("your country", 60),
  product: required("the product", 160),
  quantity: required("an approximate quantity", 80),
  email: z.string().trim().email("Please enter a valid email, e.g. name@company.com."),
  whatsapp: text(20)
    .regex(/^$|^\+?[0-9 ()-]{7,20}$/, "Use digits with the country code, e.g. +971 50 123 4567.")
    .optional(),
  whatsappConsent: z.boolean().optional(),
  requirements: text(2000).optional(),
  privacy: z.literal(true, { message: "Please agree so we can reply to you." }),
}).refine((v) => !v.whatsapp || v.whatsappConsent, {
  message: "Tick this so we may message you on WhatsApp, or leave the number blank.",
  path: ["whatsappConsent"],
});

export const supplierSchema = z.object({
  company: required("your company name"),
  location: required("your city and state", 120),
  contact: required("a contact name and phone or email", 160),
  products: required("what you make or supply", 400),
  kind: z.enum(["manufacturer", "trader"], { message: "Choose manufacturer or trader." }),
  capacity: text(300).optional(),
  privacy: z.literal(true, { message: "Please agree so we can reply to you." }),
});

export const messageSchema = z.object({
  name: required("your name", 80),
  email: z.string().trim().email("Please enter a valid email, e.g. name@company.com."),
  message: required("a short message", 2000),
  privacy: z.literal(true, { message: "Please agree so we can reply to you." }),
});

export type MessageInput = z.infer<typeof messageSchema>;
export type BuyerInput = z.infer<typeof buyerSchema>;
export type SupplierInput = z.infer<typeof supplierSchema>;

export const FILE_LIMIT = 5 * 1024 * 1024;
export const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];
