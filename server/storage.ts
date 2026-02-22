import { db } from "./db";
import { inquiries, type InsertInquiry, type InquiryResponse } from "@shared/schema";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<InquiryResponse>;
  getInquiries(): Promise<InquiryResponse[]>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(inquiry: InsertInquiry): Promise<InquiryResponse> {
    const [created] = await db.insert(inquiries).values(inquiry).returning();
    return created;
  }

  async getInquiries(): Promise<InquiryResponse[]> {
    return await db.select().from(inquiries);
  }
}

export const storage = new DatabaseStorage();
