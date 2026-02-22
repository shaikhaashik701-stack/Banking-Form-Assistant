import { useLanguage } from "@/hooks/use-language";
import { Link } from "wouter";
import { Mic, FileText, ShieldCheck, Languages } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-32 lg:pb-28 bg-gradient-to-br from-slate-50 to-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-primary text-sm font-semibold mb-6">
                AI-Powered Banking
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-tight mb-6">
                {t('hero.title')}
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/chat">
                  <span className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full text-white bg-primary shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer">
                    {t('hero.cta')}
                    <Mic className="ml-2 w-5 h-5" />
                  </span>
                </Link>
                <Link href="/how-it-works">
                  <span className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full text-slate-700 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 cursor-pointer">
                    {t('nav.howItWorks')}
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-blue-100/50 blur-3xl" />
          <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-100/40 blur-3xl" />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<Mic className="w-8 h-8 text-primary" />}
              title="Voice Assistant"
              description="Speak in your own language. No typing required."
            />
            <FeatureCard 
              icon={<FileText className="w-8 h-8 text-indigo-600" />}
              title="Auto-Fill Forms"
              description="AI automatically fills complex banking forms for you."
            />
            <FeatureCard 
              icon={<Languages className="w-8 h-8 text-rose-600" />}
              title="Multilingual"
              description="Support for Hindi, English, and regional languages."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-emerald-600" />}
              title="Secure & Private"
              description="Bank-grade security for your personal data."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-display font-bold mb-6">Ready to simplify your banking?</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already experiencing the future of accessible banking today.
          </p>
          <Link href="/chat">
            <span className="inline-block bg-white text-slate-900 px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors cursor-pointer">
              Start Now
            </span>
          </Link>
        </div>
        {/* Decorative circle */}
        <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/20 blur-[100px] rounded-full" />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:shadow-lg transition-all duration-300 group">
      <div className="mb-4 p-3 bg-white rounded-xl shadow-sm inline-block group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 text-slate-900">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
