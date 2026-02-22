import { db } from "./db";
import { contactMessages, kycForms, type InsertContactMessage, type ContactMessage, type InsertKycForm, type KycForm } from "@shared/schema";

export interface IStorage {
  createContactMessage(msg: InsertContactMessage): Promise<ContactMessage>;
  createKycForm(form: InsertKycForm): Promise<KycForm>;
}

export class DatabaseStorage implements IStorage {
  async createContactMessage(msg: InsertContactMessage): Promise<ContactMessage> {
    const [result] = await db.insert(contactMessages).values(msg).returning();
    return result;
  }

  async createKycForm(form: InsertKycForm): Promise<KycForm> {
    const [result] = await db.insert(kycForms).values(form).returning();
    return result;
  }
}

export const storage = new DatabaseStorage();
