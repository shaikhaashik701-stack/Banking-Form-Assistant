import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const msg = await storage.createContactMessage(input);
      res.status(201).json(msg);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  app.post(api.kyc.create.path, async (req, res) => {
    try {
      const input = api.kyc.create.input.parse(req.body);
      const form = await storage.createKycForm(input);
      res.status(201).json(form);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  app.post(api.chat.process.path, async (req, res) => {
    try {
      const { message, language, currentFormData } = api.chat.process.input.parse(req.body);
      
      const systemPrompt = `You are an AI bank assistant helping a user fill out a KYC form. 
The form needs: fullName, dateOfBirth, address, idNumber (like Aadhar/PAN).
Current form data: ${JSON.stringify(currentFormData)}
User language: ${language} (reply in this language)

Analyze the user's message to extract any of these fields. 
Identify if there are any obvious errors (e.g., date of birth in the future, invalid ID format).
Respond EXACTLY in JSON format with:
{
  "reply": "Your conversational response to the user",
  "updatedFormData": { ... }, 
  "errors": ["list of field names with errors, if any"]
}
Only output the JSON object, no markdown wrappers.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        response_format: { type: "json_object" }
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      res.status(200).json(result);
    } catch (err) {
      console.error("Chat process error:", err);
      res.status(200).json({
        reply: "I'm sorry, I'm having trouble processing that right now. Please try again.",
        updatedFormData: req.body?.currentFormData || {},
        errors: []
      });
    }
  });

  return httpServer;
}
