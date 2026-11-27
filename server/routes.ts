import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage, type IStorage } from "./storage";
import { api } from "@shared/routes";
import { insertLeadSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express,
  inquiryStorage: IStorage = storage
): Promise<Server> {
  app.post("/api/leads", async (req, res) => {
    const parsed = insertLeadSchema.safeParse(req.body);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      return res.status(400).json({ message: issue.message, field: issue.path.join(".") });
    }

    try {
      const { name, phone, service, period } = parsed.data;
      const lead = await inquiryStorage.createInquiry({
        name,
        phone,
        service,
        message: `Melhor período para retorno: ${period}`,
      });
      return res.status(201).json(lead);
    } catch {
      // Do not expose database internals or return success without persistence.
      return res.status(500).json({
        message: "Não foi possível salvar seu pedido agora. Tente novamente ou fale com a recepção pelo WhatsApp.",
      });
    }
  });

  // Simple form submission for contact
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await inquiryStorage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
