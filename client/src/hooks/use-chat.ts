import { useMutation } from "@tanstack/react-query";
import { api, type InsertKycForm } from "@shared/routes"; // Verify path in your project structure
import { useState } from "react";

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface ChatProcessResponse {
  reply: string;
  updatedFormData: Record<string, any>;
  errors?: string[];
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [formData, setFormData] = useState<Partial<InsertKycForm>>({});

  const processMutation = useMutation({
    mutationFn: async (payload: { message: string; language: string; currentFormData: any }) => {
      const res = await fetch(api.chat.process.path, {
        method: api.chat.process.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (!res.ok) throw new Error('Failed to process message');
      return (await res.json()) as ChatProcessResponse;
    },
    onSuccess: (data) => {
      // Add assistant reply
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        text: data.reply
      }]);

      // Update form data with whatever AI extracted
      if (data.updatedFormData) {
        setFormData(prev => ({ ...prev, ...data.updatedFormData }));
      }
    }
  });

  const sendMessage = (text: string, language: string) => {
    // Add user message immediately
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'user',
      text
    }]);

    // Send to backend
    processMutation.mutate({
      message: text,
      language,
      currentFormData: formData
    });
  };

  return {
    messages,
    setMessages,
    formData,
    setFormData,
    sendMessage,
    isProcessing: processMutation.isPending
  };
}
