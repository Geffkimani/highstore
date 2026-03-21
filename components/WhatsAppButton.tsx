'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '254712345678'; // Placeholder Kenyan number
  const message = encodeURIComponent("Hey HighStore! I'm on the site and need some help picking the right cosmic treats. Can you help me choose?");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_40px_-10px_rgba(37,211,102,0.5)] hover:scale-110 active:scale-95 transition-all group"
      aria-label="Chat with us on WhatsApp"
    >
      <div className="absolute right-full mr-4 bg-zinc-900 border border-zinc-800 text-white text-[10px] font-bold px-4 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest italic">
        Help me choose?
      </div>
      <MessageCircle className="w-8 h-8 fill-current" />
    </a>
  );
}
