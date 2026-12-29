import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { HelmetProvider } from 'react-helmet-async';
import App from '../App';

class TestIntersectionObserver {
  static instances: TestIntersectionObserver[] = [];
  target: Element | null = null;
  private callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    TestIntersectionObserver.instances.push(this);
  }

  observe(target: Element) {
    this.target = target;
  }
  unobserve() {}
  disconnect() {}

  enterViewport() {
    if (!this.target) return;
    this.callback(
      [
        {
          target: this.target,
          isIntersecting: true,
        } as IntersectionObserverEntry,
      ],
      this as unknown as IntersectionObserver,
    );
  }
}

async function renderApp() {
  const view = render(
    <HelmetProvider>
      <App />
    </HelmetProvider>,
  );

  await Promise.all([
    screen.findByText('3 remaining'),
    screen.findByRole('switch', { name: 'Annual billing' }),
    screen.findByText('Ruthless Prioritization'),
    screen.findByText(/what people say/i),
    screen.findByRole('contentinfo'),
  ]);

  return view;
}

describe('accessibility', () => {
  const originalIntersectionObserver = globalThis.IntersectionObserver;

  beforeAll(() => {
    Object.defineProperty(globalThis, 'IntersectionObserver', {
      configurable: true,
      value: TestIntersectionObserver,
    });
  });

  afterAll(() => {
    Object.defineProperty(globalThis, 'IntersectionObserver', {
      configurable: true,
      value: originalIntersectionObserver,
    });
  });

  it('activates scroll headlines when they enter the viewport', async () => {
    TestIntersectionObserver.instances = [];
    await renderApp();
    const headline = screen.getByText('Pricing.');
    const observer = TestIntersectionObserver.instances.find(
      (instance) => instance.target === headline,
    );

    expect(observer).toBeTruthy();
    observer?.enterViewport();
    await waitFor(() => expect(headline.classList.contains('active')).toBe(true));
  });

  it('has no axe violations on the landing page', async () => {
    const { container } = await renderApp();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('exposes labeled task controls and billing state to assistive technology', async () => {
    await renderApp();
    const task = screen.getByRole('button', {
      name: /mark complete: buy groceries/i,
    });
    expect(task.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(task);
    expect(task).toHaveAttribute('aria-pressed', 'true');
    const nextTask = screen.getByRole('button', {
      name: /mark incomplete: review q3 performance report/i,
    });
    expect(document.activeElement).toBe(nextTask);

    const billingSwitch = screen.getByRole('switch', {
      name: 'Annual billing',
    });
    fireEvent.click(billingSwitch);
    expect(billingSwitch.getAttribute('aria-checked')).toBe('true');
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it('resets completed demo tasks when the page is mounted again', async () => {
    const firstVisit = await renderApp();
    const task = screen.getByRole('button', { name: /mark complete: buy groceries/i });
    fireEvent.click(task);
    expect(task).toHaveAttribute('aria-pressed', 'true');

    firstVisit.unmount();
    await renderApp();

    expect(screen.getByRole('button', { name: /mark complete: buy groceries/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('provides accessible labels for task and subscription inputs', async () => {
    await renderApp();
    expect(screen.getByLabelText('New task')).toBeTruthy();
    expect(screen.getByLabelText('Email address')).toBeTruthy();
  });
});
