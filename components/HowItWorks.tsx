interface HowItWorksMessages {
  title: string;
  step1: { title: string; description: string };
  step2: { title: string; description: string };
  step3: { title: string; description: string };
}

const steps = ['step1', 'step2', 'step3'] as const;

export function HowItWorks({ messages }: { messages: HowItWorksMessages }) {
  return (
    <section className="py-24 px-6 bg-navy-50/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 text-center mb-16 animate-on-scroll">
          {messages.title}
        </h2>
        <div className="space-y-16">
          {steps.map((stepId, index) => {
            const step = messages[stepId];
            return (
              <div
                key={stepId}
                className="flex flex-col md:flex-row gap-6 md:gap-12 items-center animate-on-scroll"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-navy-900 text-white flex items-center justify-center text-2xl font-bold">
                  {index + 1}
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-semibold text-navy-900 mb-2">{step.title}</h3>
                  <p className="text-navy-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
