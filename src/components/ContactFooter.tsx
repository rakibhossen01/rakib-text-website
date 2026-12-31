import {ArrowUpRight, Check, Copy, Send} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {PROFILE} from '../data/portfolio';

const PROJECT_TYPES = ['Web App', 'UI/UX Design', 'Brand Website', 'Audit'];

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Web App');
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveredViaNetlify, setDeliveredViaNetlify] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and a brief project note.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so I can reply.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const payload = new URLSearchParams({
      'form-name': 'contact',
      'bot-field': botField,
      name: trimmedName,
      email: trimmedEmail,
      projectType,
      message: trimmedMessage,
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: payload.toString(),
      });

      setDeliveredViaNetlify(response.ok);
      setSubmitted(true);
    } catch {
      setDeliveredViaNetlify(false);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setProjectType('Web App');
    setMessage('');
    setBotField('');
    setError('');
    setDeliveredViaNetlify(false);
    setSubmitted(false);
  };

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24 scroll-mt-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-ink-muted">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Tell me what you are building, your ideal launch window, and what success looks like. I typically respond within one business day.
            </p>

            <div className="mt-8 border-t border-hairline pt-6">
              <p className="text-xs text-ink-muted">Direct Email</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display text-base font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-accent hover:decoration-accent sm:text-lg break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-surface-muted whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-5 text-xs text-ink-muted">
                {PROFILE.location} · Open to remote collaboration worldwide
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-hairline bg-surface p-7 sm:p-9">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink">
                  {deliveredViaNetlify
                    ? `Message sent, ${name.trim()}.`
                    : `Inquiry received, ${name.trim()}.`}
                </h3>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-ink-secondary">
                  {deliveredViaNetlify ? (
                    <>
                      Thanks for reaching out about your{' '}
                      <strong className="font-medium text-ink">{projectType}</strong> project. Your
                      message has been submitted and I will reply within one business day.
                    </>
                  ) : (
                    <>
                      Thanks for reaching out about your{' '}
                      <strong className="font-medium text-ink">{projectType}</strong> project. Once
                      deployed on Netlify, submissions go straight to your Netlify Forms dashboard.
                      In the meantime, you can also send it directly to{' '}
                      <a
                        href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                          `${projectType} Inquiry from ${name.trim()}`
                        )}&body=${encodeURIComponent(message.trim())}`}
                        className="text-accent underline underline-offset-4"
                      >
                        {PROFILE.email}
                      </a>
                      .
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex min-h-10 items-center justify-center rounded-lg border border-hairline bg-canvas px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
              >
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="projectType" value={projectType} />
                <p className="hidden">
                  <label>
                    Do not fill this out:{' '}
                    <input
                      name="bot-field"
                      value={botField}
                      onChange={(event) => setBotField(event.target.value)}
                    />
                  </label>
                </p>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inquiry-name" className="block text-xs font-medium text-ink">
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Nadia Rahman"
                      className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-email" className="block text-xs font-medium text-ink">
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="nadia@company.com"
                      className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <span className="block text-xs font-medium text-ink">Project Scope</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setProjectType(type)}
                          className={`min-h-9 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            active
                              ? 'border-ink bg-ink text-white'
                              : 'border-hairline bg-canvas text-ink-secondary hover:text-ink'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="inquiry-message" className="block text-xs font-medium text-ink">
                    Project Brief
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share a quick overview of the product, timeline, and goals..."
                    className="mt-1.5 w-full resize-y rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                {error && (
                  <p role="alert" className="mt-4 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-ink-muted">Direct reply within 24 hours.</p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-65 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-8">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-5">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-ink"
              >
                <span>{social.label}</span>
                {social.href.startsWith('http') && (
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
