import { useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import confirmationEmailHtml from '../emails/done-newsletter-confirmation.html?raw';

const TEMPLATE_ID = 'template_gw1aoon';
const DEMO_NOTE = 'Demo & portfolio project only — no live newsletter or recurring emails.';

const SubscribeForm = () => {
  const CORAL = '#ff7f50';

  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!SERVICE_ID || !PUBLIC_KEY) {
      setStatus('error');
      setMessage('Subscription is unavailable right now. Please try again later.');
      return;
    }

    const form = formRef.current;
    if (!form) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const emailInput = form.elements.namedItem('user_email');
    if (!(emailInput instanceof HTMLInputElement)) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      return;
    }

    setStatus('loading');

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          user_email: emailInput.value.trim(),
          message_html: confirmationEmailHtml,
        },
        {
          publicKey: PUBLIC_KEY,
        },
      );
      setStatus('success');
      setMessage('Thanks for subscribing! Your confirmation is on its way.');
      formRef.current?.reset();
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="subscribe-container">
      <h2 className="mb-5 mt-10 text-[42px]">SUBSCRIBE to DONE Updates</h2>

      <form
        id="subscribe-form"
        className="flex flex-col sm:flex-row gap-3"
        ref={formRef}
        onSubmit={handleSubscribe}
      >
        <label className="sr-only" htmlFor="subscribe-email">
          Email address
        </label>
        <input
          id="subscribe-email"
          type="email"
          name="user_email"
          className="border-2 border-[#FFFDF9] bg-[#FFFDF9] font-outfit placeholder:font-outfit text-xs font-700 text-left tracking-widest uppercase px-4 py-2 h-13 rounded-lg transition-colors"
          style={{ color: '#130f40' }}
          placeholder="Enter your email address"
          required
        />

        <button
          type="submit"
          disabled={status === 'loading'}
          className="border-2 border-[#FFFDF9] text-[#FFFDF9] font-outfit text-xs font-700 tracking-widest uppercase px-8 py-4 h-13 rounded-lg transition-colors disabled:cursor-wait disabled:opacity-60"
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = CORAL;
            (e.currentTarget as HTMLButtonElement).style.color = '#130f40';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
            (e.currentTarget as HTMLButtonElement).style.color = '#FFFDF9';
          }}
        >
          {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
        </button>
      </form>

      <p
        className={`font-mono text-[14px] font-600 tracking-wide mt-4 status-message ${status === 'success' ? 'text-[#2DD4BF]' : status === 'error' ? 'text-[#FF9A76]' : 'text-[#FFFDF9]'}`}
        role={status === 'error' ? 'alert' : 'status'}
        aria-live={status === 'error' ? 'assertive' : 'polite'}
        aria-atomic="true"
      >
        {message}
      </p>

      <p className="font-mono text-[12px] tracking-wide mt-2 text-[#FFFDF9]/80 max-w-[460px]">
        {DEMO_NOTE}
      </p>
    </div>
  );
};

export default SubscribeForm;
