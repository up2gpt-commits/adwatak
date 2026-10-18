import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us — Support and Help",
  description:
    "Contact us to report a bug, request a new tool, or ask about any of our 80+ free calculators, converters, PDF, text, image, Islamic, and AI tools.",
  alternates: {
    canonical: "https://adwatak.cloud/en/contact",
    languages: {
      "ar": "https://adwatak.cloud/contact",
      "en": "https://adwatak.cloud/en/contact",
      "tr": "https://adwatak.cloud/tr/contact",
      "id": "https://adwatak.cloud/id/contact",
      "fr": "https://adwatak.cloud/fr/contact",
      "x-default": "https://adwatak.cloud/contact"
    },
  },
};

const faqs = [
  {
    q: "How fast do you reply?",
    a: "We usually respond within 24 to 48 hours on business days. Complex requests may take a little longer, but every message is read and answered. If you have not heard back within three business days, resend your message and note that it is a follow-up.",
  },
  {
    q: "How do I report a bug in a tool?",
    a: "Include the tool name, what you were trying to do, the result you saw, and what you expected instead. Add your browser and device, and if possible a screenshot or the exact page URL. That saves us a lot of time reproducing the issue.",
  },
  {
    q: "How do I suggest a new tool?",
    a: "Describe the task you want to accomplish and why you need it, with an example of the inputs and the output you expect. We look at recurring tasks that help large groups of users, so we cannot build every individual request, but each one is read and recorded.",
  },
  {
    q: "Do you accept advertising and partnerships?",
    a: "You can contact us about advertising or partnerships and choose the advertising topic in the form. Explain the nature of your business and the format you have in mind, and the team will follow up with the available details and requirements.",
  },
  {
    q: "Can I copy your tools onto my own site?",
    a: "We do not grant full copies of the site, but limited quoting with clear attribution and a link back to the tool page is welcome. Contact us first if you want to reuse written content from the site so we can agree on the right format.",
  },
];

export default function ContactPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "Contact Us", "item": "https://adwatak.cloud/en/contact" },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Contact Us</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact Us</h1>
        <p className="text-gray-400 text-sm mb-6">We&apos;d love to hear from you</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <div className="text-gray-600 leading-relaxed space-y-4">
              <p>
                Have a question, a suggestion, or a note about one of the tools? We take messages
                seriously and we want to know what the site is missing or what should be fixed.
                Send a clear message with all the details we need and the team will get back to
                you as soon as possible.
              </p>
              <p>
                The most reliable way to reach us is email or the message form on this page; both
                arrive directly with the team. The X (Twitter) account is fine for quick remarks,
                but it is not the right place to report a technical problem that needs detail.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">📧</span>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a
                      href="mailto:contact@adwatak.cloud"
                      className="text-blue-600 hover:text-blue-700 no-underline"
                    >
                      contact@adwatak.cloud
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">🐦</span>
                  <div>
                    <p className="font-semibold text-gray-900">X (Twitter)</p>
                    <a
                      href="https://twitter.com/adawatak"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 no-underline"
                    >
                      @adawatak
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">💡</span>
                  <div>
                    <p className="font-semibold text-gray-900">Suggest a Tool</p>
                    <p className="text-sm text-gray-500">
                      Have an idea for a new tool? We&apos;d love to hear it!
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 mt-6">
                <p className="text-sm text-blue-800">
                  <strong>Response time:</strong> We typically reply within 24-48 hours
                  during business days.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Send a Message</h2>
            <form
              action="mailto:contact@adwatak.cloud"
              method="post"
              encType="text/plain"
              className="space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors bg-white"
                >
                  <option value="">Select a subject...</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Bug Report">Bug Report</option>
                  <option value="Tool Suggestion">Tool Suggestion</option>
                  <option value="AdSense Question">AdSense / Partnership</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors resize-vertical"
                  placeholder="How can we help you?"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white font-bold py-3 px-6 rounded-xl border-none text-base cursor-pointer hover:bg-blue-700 transition-colors w-full"
              >
                Send Message ✉️
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">How to help us help you</h2>
        <div className="text-gray-600 leading-relaxed space-y-4">
          <h3 className="font-semibold text-gray-900 pt-2">When reporting a bug</h3>
          <p>
            The clearer the message, the faster the fix. Include the tool name, the steps you took
            in order, the result you saw, and the result you expected. Add your device type and
            browser if the issue is related to display or input. These details turn a vague report
            into a problem we can fix directly, without a round of follow-up questions.
          </p>
          <h3 className="font-semibold text-gray-900 pt-2">When suggesting a new tool</h3>
          <p>
            Describe the task itself rather than the look: what inputs you would enter, what output
            you need, and how often you need it. We prioritise recurring tasks that serve the
            largest number of users, and we log individual requests for later review. We cannot
            build every request immediately, but we do not ignore suggestions that reach us.
          </p>
          <h3 className="font-semibold text-gray-900 pt-2">Advertising and partnerships</h3>
          <p>
            We welcome enquiries about advertising and partnerships through the
            &quot;AdSense / Partnership&quot; topic in the form. Tell us about the nature of your
            business, the format you want, and the expected duration, and we will explain what is
            available and the requirements before any agreement. We do not display misleading
            content or ads that block the use of the tools.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        {faqs.map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link
          href="/en"
          className="text-blue-600 hover:text-blue-700 font-semibold no-underline"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
