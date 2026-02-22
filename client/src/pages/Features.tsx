import { useLanguage } from "@/hooks/use-language";
import { Mic, FileText, AlertCircle, Languages, CheckCircle2 } from "lucide-react";

export default function Features() {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Mic className="w-12 h-12 text-primary" />,
      title: "Voice Input Assistance",
      desc: "Speak naturally in Hindi or English. Our advanced AI understands regional accents and converts your speech to text instantly, making form filling accessible for everyone."
    },
    {
      icon: <FileText className="w-12 h-12 text-indigo-600" />,
      title: "Automatic Form Filling",
      desc: "Just answer simple questions. The assistant automatically identifies the required information and places it in the correct fields of the banking form."
    },
    {
      icon: <AlertCircle className="w-12 h-12 text-amber-500" />,
      title: "Error Detection",
      desc: "Smart validation checks your inputs in real-time. If something looks wrong (like an invalid PAN format), the assistant alerts you immediately and helps you fix it."
    },
    {
      icon: <Languages className="w-12 h-12 text-rose-500" />,
      title: "Multilingual Support",
      desc: "Breaking language barriers. The entire interface and the AI assistant can switch between Hindi and English instantly, ensuring you understand every step."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Powerful Features</h1>
          <p className="text-lg text-muted-foreground">
            Everything you need to navigate banking forms with confidence and ease.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {features.map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex gap-6 hover:shadow-md transition-shadow">
              <div className="shrink-0 bg-slate-50 p-4 rounded-xl h-fit">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-center mb-10">Why Choose AI Bank Assistant?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-red-500 mb-4 flex items-center gap-2">
                Traditional Way
              </h3>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✕</span>
                  Complex paper forms with small text
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✕</span>
                  Language barriers causing confusion
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✕</span>
                  Risk of rejection due to small mistakes
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✕</span>
                  Requires visiting bank branch
                </li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-emerald-600 mb-4 flex items-center gap-2">
                With AI Assistant
              </h3>
              <ul className="space-y-4 text-slate-700">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" />
                  Voice-guided interactive process
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" />
                  Full support in your local language
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" />
                  Instant error checking and correction
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" />
                  Do it from home, anytime
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
