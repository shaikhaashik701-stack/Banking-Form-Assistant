import { z } from 'zod';
import { insertContactMessageSchema, insertKycFormSchema, contactMessages, kycForms } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  contact: {
    create: {
      method: 'POST' as const,
      path: '/api/contact' as const,
      input: insertContactMessageSchema,
      responses: {
        201: z.custom<typeof contactMessages.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
  kyc: {
    create: {
      method: 'POST' as const,
      path: '/api/kyc' as const,
      input: insertKycFormSchema,
      responses: {
        201: z.custom<typeof kycForms.$inferSelect>(),
        400: errorSchemas.validation,
      }
    }
  },
  chat: {
    process: {
      method: 'POST' as const,
      path: '/api/chat/process' as const,
      input: z.object({
        message: z.string(),
        language: z.string().default('hi'),
        currentFormData: z.record(z.any()).default({}),
      }),
      responses: {
        200: z.object({
          reply: z.string(),
          updatedFormData: z.record(z.any()),
          errors: z.array(z.string()).optional(),
        }),
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
