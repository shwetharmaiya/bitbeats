"use client";
import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    
    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
    };

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setStatus('Message sent! I’ll get back to you soon.');
      e.target.reset();
    } else {
      setStatus('Error sending message. Please try again.');
    }
  };

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Contact Me</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input name="name" type="text" required className="w-full p-2 border rounded-md dark:bg-zinc-900" />
        </div>
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input name="email" type="email" required className="w-full p-2 border rounded-md dark:bg-zinc-900" />
        </div>
        <div>
          <label className="block mb-1 font-medium">Message</label>
          <textarea name="message" rows="5" required className="w-full p-2 border rounded-md dark:bg-zinc-900"></textarea>
        </div>
        <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
          Send Message
        </button>
      </form>
      {status && <p className="mt-4 text-sm font-semibold">{status}</p>}
    </main>
  );
}