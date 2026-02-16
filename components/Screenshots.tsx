interface ScreenshotsMessages {
  title: string;
}

export function Screenshots({ messages }: { messages: ScreenshotsMessages }) {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 text-center mb-16 animate-on-scroll">
          {messages.title}
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="animate-on-scroll"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-52 h-[400px] sm:w-56 sm:h-[440px] rounded-[2rem] border-[12px] border-navy-900 bg-gradient-to-b from-navy-100 to-white shadow-xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center p-6">
                  <div className="text-center text-navy-400 text-sm">
                    <div className="w-20 h-32 mx-auto mb-4 rounded-lg bg-navy-200/50" />
                    <p>Screenshot {i}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
