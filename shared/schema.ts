import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We'll define a simple schema for contact inquiries just in case they need to be stored
// Although the primary CTA is WhatsApp, having a contact form fallback is often useful.
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  service: text("service"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({ 
  id: true, 
  createdAt: true 
});

// The return period is saved in the existing message field, preserving the
// current PostgreSQL schema and existing inquiries.
export const leadPeriods = ["Manhã", "Tarde", "Qualquer horário"] as const;
export const leadServices = [
  "Avaliação Geral com Câmera Intra-oral",
  "Avaliação com Câmera Intra-oral",
  "Limpeza e Prevenção",
  "Restaurações em Geral",
  "Implantes Dentários",
  "Próteses em Geral",
  "Aparelho Ortodôntico",
  "Tratamento de Canal (Endodontia)",
  "Cirurgias Simples e de Siso",
] as const;

export const insertLeadSchema = z.object({
  name: z.string().trim().min(3, "Informe seu nome completo.").max(120, "Nome muito longo.")
    .refine((name) => name.split(/\s+/).length >= 2, "Informe seu nome e sobrenome."),
  phone: z.string().max(25, "WhatsApp inválido.")
    .transform((phone) => phone.replace(/\D/g, ""))
    .refine((phone) => /^[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/.test(phone), "Informe um WhatsApp com DDD válido."),
  service: z.enum(leadServices, { errorMap: () => ({ message: "Selecione um tratamento de interesse." }) }),
  period: z.enum(leadPeriods, { errorMap: () => ({ message: "Selecione o melhor período para retorno." }) }),
});

export type InsertLead = z.infer<typeof insertLeadSchema>;

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;

export type CreateInquiryRequest = InsertInquiry;
export type InquiryResponse = Inquiry;
