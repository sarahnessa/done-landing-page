import { useState } from 'react';
import ScrollHeadline from './ScrollHeadline.tsx';

const DARK = '#2D234A';

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <section id="pricing" className="max-w-6xl mx-auto px-6 py-24 bg-[#FFFDF9]">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between border-b-2 border-neutral-600 mb-16 pb-8 gap-4">
        <h2 className="text-5xl md:text-6xl font-700 tracking-tight leading-none mb-6">
          <ScrollHeadline text={'Pricing.'} />
        </h2>
      </div>
      <div className="flex justify-end items-center gap-3 mb-7">
        <span
          className={`font-sans text-xs font-700 tracking-widest uppercase leading-none shrink-0 ${!annual ? 'text-ink' : 'text-neutral-600'}`}
        >
          Monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label="Annual billing"
          onClick={() => setAnnual(!annual)}
          className="w-12 h-6 border-2 relative transition-colors rounded-full"
          style={{
            borderColor: DARK,
            backgroundColor: annual ? DARK : '#FFFDF9',
          }}
        >
          <span
            aria-hidden="true"
            className="absolute top-0.5 w-4 h-4 bg-[#364FC7] border border-[#364FC7] rounded-full transition-all"
            style={{ left: annual ? '1.4rem' : '0.1rem' }}
          />
        </button>
        <span
          className={`font-sans text-xs font-700 tracking-widest uppercase leading-none shrink-0 ${annual ? 'text-ink' : 'text-neutral-600'}`}
        >
          Annual <span className="text-[#333]">−20%</span>
        </span>
      </div>
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-0 border-l-2 border-t-2"
        style={{ borderColor: DARK }}
      >
        {[
          {
            id: '1',
            name: 'FREE',
            price: '$0',
            period: 'forever',
            features: ['Up to 10 active tasks', 'Daily focus view', 'Mobile app', 'Offline mode'],
            cta: 'Start Free',
            highlight: false,
          },
          {
            id: '2',
            name: 'PRO',
            price: annual ? '$7' : '$9',
            period: 'per month',
            features: [
              'Unlimited tasks',
              'Recurring tasks',
              'Tags & filters',
              'Priority support',
              'Calendar sync',
            ],
            cta: 'Get Pro',
            highlight: true,
          },
          {
            id: '3',
            name: 'TEAM',
            price: annual ? '$12' : '$15',
            period: 'per user / month',
            features: [
              'Everything in Pro',
              'Shared workspaces',
              'Admin controls',
              'Audit logs',
              'SSO / SAML',
            ],
            cta: 'Contact Sales',
            highlight: false,
          },
        ].map((plan) => (
          <div
            key={plan.name}
            className="border-r-2 border-b-2 p-8 flex flex-col"
            style={{
              borderColor: DARK,
              backgroundColor: plan.highlight ? DARK : '#FFF6F3',
              color: plan.highlight ? '#FFF6F3' : undefined,
            }}
          >
            <div
              className={`font-sans text-xs font-700 tracking-widest uppercase mb-6 ${plan.highlight ? 'text-[#6B85FF]' : 'text-neutral-600'}`}
            >
              {plan.name}
            </div>
            <div className="mb-6">
              <span className="text-5xl font-700 tracking-tight">{plan.price}</span>
              <span
                className={`font-mono text-xs ml-2 ${plan.highlight ? 'text-[#FFF6F3]/95' : 'text-neutral-600'}`}
              >
                {plan.period}
              </span>
            </div>
            <ul className="space-y-3 mb-10 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm font-500">
                  <div className="w-4 h-4 shrink-0 border-2 border-[#364FC7] bg-[#364FC7] rounded flex items-center justify-center">
                    <svg
                      viewBox="0 0 10 10"
                      className="w-2.5 h-2.5"
                      fill="none"
                      stroke="#FFF6F3"
                      strokeWidth="2.5"
                    >
                      <polyline points="1.5,5 4,7.5 8.5,2" />
                    </svg>
                  </div>
                  {f}
                </li>
              ))}
            </ul>
            <button
              className={`${plan.id === '2' ? 'plan-center-highlight' : 'plan-side-highlight'} border-2 font-outfit text-xs font-700 tracking-widest uppercase px-6 py-3 rounded-lg transition-colors hover:!bg-[#364FC7] hover:!border-[#364FC7] hover:!text-[#FAF9F6]`}
              style={
                plan.highlight
                  ? {
                      borderColor: '#364FC7',
                      backgroundColor: '#364FC7',
                      color: '#FFF6F3',
                    }
                  : {
                      borderColor: DARK,
                      backgroundColor: 'transparent',
                      color: DARK,
                    }
              }
            >
              {plan.cta} →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
