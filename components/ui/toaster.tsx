'use client';

import { useEffect, useState } from 'react';

export function Toaster() {
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    const handler = (event: CustomEvent<string>) => {
      setMessages((prev) => [...prev.slice(-2), event.detail]);
      setTimeout(() => {
        setMessages((prev) => prev.slice(1));
      }, 3000);
    };

    window.addEventListener('app-toast', handler as EventListener);
    return () => window.removeEventListener('app-toast', handler as EventListener);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 flex w-72 flex-col gap-2">
      {messages.map((message, index) => (
        <div key={`${message}-${index}`} className="rounded-md border border-white/20 bg-muted p-4 text-sm shadow-lg">
          {message}
        </div>
      ))}
    </div>
  );
}

export function toast(message: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('app-toast', { detail: message }));
}
