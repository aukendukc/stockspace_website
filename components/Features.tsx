interface FeaturesMessages {
  title: string;
  realtime: { title: string; description: string };
  ai: { title: string; description: string };
  watchlist: { title: string; description: string };
}

const features = [
  { id: 'realtime', icon: '📊' },
  { id: 'ai', icon: '🤖' },
  { id: 'watchlist', icon: '⭐' },
] as const;

export function Features({ messages }: { messages: FeaturesMessages }) {
  return (
    <section className="py-24 px-6 bg-navy-50/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 text-center mb-16 animate-on-scroll">
          {messages.title}
        </h2>
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {features.map(({ id, icon }, index) => {
            const feature = messages[id];
            return (
              <div
                key={id}
                className="bg-white rounded-2xl p-8 shadow-sm border border-navy-100 hover:shadow-md transition-shadow animate-on-scroll"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="text-xl font-semibold text-navy-900 mb-3">{feature.title}</h3>
                <p className="text-navy-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
