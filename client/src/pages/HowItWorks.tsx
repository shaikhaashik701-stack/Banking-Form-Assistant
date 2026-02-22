import { Mic, Cpu, FileCheck, Send } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <Mic className="w-8 h-8 text-white" />,
      title: "Step 1: Speak or Type",
      desc: "Simply tell the assistant your details like name, address, or PAN number. You can speak in Hindi or English."
    },
    {
      icon: <Cpu className="w-8 h-8 text-white" />,
      title: "Step 2: AI Processing",
      desc: "Our smart AI analyzes your input, understands the context, and extracts the relevant information accurately."
    },
    {
      icon: <FileCheck className="w-8 h-8 text-white" />,
      title: "Step 3: Auto-Filling",
      desc: "The assistant fills the banking form fields for you instantly. It highlights any errors or missing information."
    },
    {
      icon: <Send className="w-8 h-8 text-white" />,
      title: "Step 4: Review & Submit",
      desc: "Once the form is complete, verify the details and click submit. Your application is securely sent to the bank."
    }
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">How It Works</h1>
          <p className="text-lg text-muted-foreground">
            From voice to verified application in four simple steps.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-100 -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className={`relative flex items-center md:justify-between ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                
                {/* Connector Dot */}
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-4 border-primary rounded-full z-10" />

                {/* Content Side */}
                <div className="flex-1 md:w-[45%]">
                  <div className={`flex flex-col gap-4 p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:shadow-lg transition-all duration-300`}>
                    <div className="w-16 h-16 rounded-2xl bg-primary shadow-lg shadow-primary/30 flex items-center justify-center shrink-0">
                      {step.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </div>

                {/* Spacer Side */}
                <div className="hidden md:block flex-1 md:w-[45%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
