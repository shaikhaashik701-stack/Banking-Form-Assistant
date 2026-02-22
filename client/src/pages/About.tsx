export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-slate-50 py-20 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-6">Bridging the Banking Divide</h1>
          <p className="text-xl text-muted-foreground">
            We believe financial services should be accessible to everyone, regardless of language, literacy, or location.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">The Problem</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            For millions of people in rural and semi-urban areas, walking into a bank is intimidating. Forms are complex, often in English, and require a level of literacy that excludes a vast population. This creates a barrier to financial inclusion, leaving many dependent on agents or simply unbanked.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Solution</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            The AI Bank Assistant is designed to be a friendly, patient, and knowledgeable helper that lives in your pocket. By using advanced Voice AI and Natural Language Processing, we turn complex forms into simple conversations.
          </p>
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h3 className="font-semibold text-primary mb-2">Key Goals</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-700">
              <li>Eliminate language barriers in banking</li>
              <li>Reduce form rejection rates through AI validation</li>
              <li>Empower senior citizens and rural users</li>
              <li>Make financial independence a reality for all</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Technology</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            We leverage cutting-edge Large Language Models (LLMs) to understand context, intent, and regional dialects. Our platform is built with a security-first approach, ensuring that sensitive user data is handled with the highest standards of banking privacy.
          </p>
        </section>
      </div>
    </div>
  );
}
