import { useLanguage } from "@/hooks/use-language";
import { useChat } from "@/hooks/use-chat";
import { useSubmitKyc } from "@/hooks/use-kyc";
import { Mic, Send, User, Bot, Loader2, CheckCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertKycFormSchema } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatPage() {
  const { t, language } = useLanguage();
  const { messages, setMessages, formData, sendMessage, isProcessing } = useChat();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: 'welcome',
        role: 'assistant',
        text: t('chat.welcome')
      }]);
    }
  }, [t, messages.length, setMessages]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input, language);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Mock voice input
  const handleVoiceInput = () => {
    // In a real app, this would trigger Web Speech API
    const mockInputs = [
      "My name is Rahul Kumar",
      "My date of birth is 15th August 1990",
      "My PAN number is ABCDE1234F",
    ];
    const randomInput = mockInputs[Math.floor(Math.random() * mockInputs.length)];
    setInput(randomInput);
  };

  return (
    <div className="h-[calc(100vh-64px)] bg-slate-100 p-4 lg:p-6 overflow-hidden">
      <div className="max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT: Chat Interface */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 flex flex-col h-full overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-full">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800">Bank Assistant</h2>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Online
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`
                    max-w-[85%] p-4 rounded-2xl shadow-sm
                    ${msg.role === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-tr-none' 
                      : 'bg-slate-100 text-slate-800 rounded-tl-none'}
                  `}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isProcessing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none flex gap-2 items-center">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2 items-end">
              <button 
                onClick={handleVoiceInput}
                className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                title="Voice Input (Mock)"
              >
                <Mic className="w-5 h-5" />
              </button>
              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t('chat.placeholder')}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 pr-10 resize-none focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                  rows={1}
                  style={{ minHeight: '44px', maxHeight: '120px' }}
                />
              </div>
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isProcessing}
                className="p-3 rounded-full bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-2">
              Voice input simulates speech-to-text for this demo.
            </p>
          </div>
        </div>

        {/* RIGHT: Live Form */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 flex flex-col h-full overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <h2 className="font-semibold text-slate-800">{t('form.title')}</h2>
            <p className="text-xs text-muted-foreground">Auto-filling as you chat</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
            <LiveKycForm initialData={formData} />
          </div>
        </div>

      </div>
    </div>
  );
}

// Separate component for form logic
function LiveKycForm({ initialData }: { initialData: any }) {
  const { t, language } = useLanguage();
  const mutation = useSubmitKyc();
  
  const form = useForm({
    resolver: zodResolver(insertKycFormSchema),
    defaultValues: {
      language: language,
      formData: initialData
    }
  });

  // Update form values when AI extracts new data
  useEffect(() => {
    if (initialData) {
      // In a real implementation, we would map specific fields
      // For this demo, we assume the AI returns keys matching what we display
    }
  }, [initialData]);

  const onSubmit = (data: any) => {
    mutation.mutate({
      language: language,
      formData: data // In reality, we'd structure this properly
    });
  };

  if (mutation.isSuccess) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-6 animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">{t('form.success')}</h3>
        <p className="text-muted-foreground">Your application has been securely submitted to the bank.</p>
      </div>
    );
  }

  // Helper to get value from the dynamic formData blob or empty string
  const getValue = (key: string) => initialData?.[key] || "";

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      
      <div className="space-y-4">
        <div className="group">
          <label className="block text-sm font-medium text-slate-700 mb-1">{t('form.fullName')}</label>
          <input 
            type="text" 
            readOnly 
            value={getValue('fullName')}
            className={`w-full px-4 py-3 rounded-xl border bg-slate-50 transition-all ${getValue('fullName') ? 'border-green-300 bg-green-50/30' : 'border-slate-200'}`}
            placeholder="Waiting for input..."
          />
        </div>

        <div className="group">
          <label className="block text-sm font-medium text-slate-700 mb-1">{t('form.dob')}</label>
          <input 
            type="text" 
            readOnly 
            value={getValue('dob')}
            className={`w-full px-4 py-3 rounded-xl border bg-slate-50 transition-all ${getValue('dob') ? 'border-green-300 bg-green-50/30' : 'border-slate-200'}`}
            placeholder="DD/MM/YYYY"
          />
        </div>

        <div className="group">
          <label className="block text-sm font-medium text-slate-700 mb-1">{t('form.pan')}</label>
          <input 
            type="text" 
            readOnly 
            value={getValue('pan')}
            className={`w-full px-4 py-3 rounded-xl border bg-slate-50 transition-all ${getValue('pan') ? 'border-green-300 bg-green-50/30' : 'border-slate-200'}`}
            placeholder="ABCDE1234F"
          />
        </div>

        <div className="group">
          <label className="block text-sm font-medium text-slate-700 mb-1">{t('form.aadhaar')}</label>
          <input 
            type="text" 
            readOnly 
            value={getValue('aadhaar')}
            className={`w-full px-4 py-3 rounded-xl border bg-slate-50 transition-all ${getValue('aadhaar') ? 'border-green-300 bg-green-50/30' : 'border-slate-200'}`}
            placeholder="1234 5678 9012"
          />
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onSubmit({ formData: initialData })} // Using a simplified submit for demo
          disabled={mutation.isPending || Object.keys(initialData).length === 0}
          className="w-full flex items-center justify-center py-4 px-6 rounded-xl font-semibold text-white bg-slate-900 shadow-lg shadow-slate-900/20 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              {t('form.submitting')}
            </>
          ) : (
            t('form.submit')
          )}
        </button>
        {Object.keys(initialData).length === 0 && (
          <p className="text-xs text-center text-muted-foreground mt-3">
            Please chat with the assistant to fill the form details first.
          </p>
        )}
      </div>
    </form>
  );
}
