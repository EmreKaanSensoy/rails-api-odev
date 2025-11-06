'use client';

import { useEffect, useState } from 'react';

interface Message {
  id: string;
  text: string;
  type: 'success' | 'error';
}

declare global {
  interface Window {
    showMessage: (text: string, type?: 'success' | 'error') => void;
  }
}

export default function MessageContainer() {
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    // Global function to show messages (for compatibility with tests)
    if (typeof window !== 'undefined') {
      window.showMessage = (text: string, type: 'success' | 'error' = 'success') => {
        const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
        const newMessage: Message = { id, text, type };
        setMessages((prev) => [...prev, newMessage]);

        setTimeout(() => {
          setMessages((prev) => prev.filter((msg) => msg.id !== id));
        }, 5000);
      };
      
      // Also expose it on document for easier access
      (document as any).showMessage = window.showMessage;
    }
  }, []);

  return (
    <div id="message-container">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`message ${message.type === 'success' ? 'success-message' : 'error'}`}
          data-cy={message.type === 'success' ? 'success-message' : undefined}
        >
          {message.text}
        </div>
      ))}
    </div>
  );
}

