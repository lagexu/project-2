'use client';

import { useEffect, useState } from 'react';

type Message = {
  id: number;
  text: string;
};

export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/message')
      .then((res) => res.json())
      .then((data) => {
        setMessages(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center   p-4">
      <h1 className="text-3xl font-bold mb-4">Simple Fullstack App</h1>

      {loading ? (
        <p>Loading messages...</p>
      ) : (
        <ul className="space-y-2">
          {messages.map((msg) => (
            <li key={msg.id} className="border p-4 rounded shadow">
              {msg.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}