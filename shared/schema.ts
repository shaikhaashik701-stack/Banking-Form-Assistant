import { pgTable, text, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).omit({ id: true, createdAt: true });
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;

export const kycForms = pgTable("kyc_forms", {
  id: serial("id").primaryKey(),
  formData: jsonb("form_data").notNull(),
  language: text("language").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertKycFormSchema = createInsertSchema(kycForms).omit({ id: true, createdAt: true });
export type InsertKycForm = z.infer<typeof insertKycFormSchema>;
export type KycForm = typeof kycForms.$inferSelect;
