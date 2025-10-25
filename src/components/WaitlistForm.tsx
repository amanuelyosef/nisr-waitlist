import { useState } from 'react';
import { db } from '../lib/firebase';
import {
  doc,
  serverTimestamp,
  runTransaction,
} from 'firebase/firestore';

export default function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setStatus('error');
      setMessage('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      // Use the email as the document id (encoded) and write inside a transaction to
      // ensure we don't overwrite an existing entry.
      const id = encodeURIComponent(email.toLowerCase());
      const docRef = doc(db, 'waitlist', id);

      await runTransaction(db, async (tx) => {
        const snap = await tx.get(docRef);
        if (snap.exists()) {
          // someone else already added it
          throw new Error('EXISTS');
        }

        tx.set(docRef, {
          email,
          createdAt: serverTimestamp(),
        });
      });

      setStatus('success');
      setMessage("Successfully joined the waitlist! We'll notify you soon.");
      setEmail('');
    } catch (err: any) {
      if (err && err.message === 'EXISTS') {
        setStatus('error');
        setMessage('This email is already on the waitlist!');
      } else {
        console.error('Failed to add waitlist email', err);
        setStatus('error');
        setMessage('Something went wrong. Please try again.');
      }
    }
  };

  return (
    <form id="waitlist-form" onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="waitlist-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="flex-1 px-6 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-lg"
          disabled={status === 'loading'}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shadow-lg shadow-pink-500/30"
        >
          {status === 'loading' ? 'Joining...' : 'Notify Me'}
        </button>
      </div>

      {message && (
        <p className={`text-sm font-medium ${
          status === 'success' ? 'text-green-600' : 'text-red-600'
        }`}>
          {message}
        </p>
      )}
    </form>
  );
}
