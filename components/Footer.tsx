interface FooterMessages {
  copyright: string;
}

export function Footer({ messages }: { messages: FooterMessages }) {
  return (
    <footer className="py-8 px-6 border-t border-navy-100 bg-white">
      <div className="max-w-6xl mx-auto text-center text-navy-500 text-sm">
        {messages.copyright}
      </div>
    </footer>
  );
}
