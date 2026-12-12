import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div>
      <header className="bg-heritage-primary px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="font-semibold text-heritage-gold">ទំនាក់ទំនង</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Contact Us
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            មានសំណួរ ឬចង់ចែករំលែកមតិយោបល់អំពីមរតកខ្មែរ?
            សូមផ្ញើសារមកកាន់យើងខ្ញុំ។ យើងរីករាយក្នុងការស្តាប់ពីអ្នក។
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <section aria-labelledby="contact-info-title">
          <h2
            id="contact-info-title"
            className="text-2xl font-bold text-heritage-primary sm:text-3xl"
          >
            Contact Information
          </h2>
          <p className="mt-3 leading-8 text-gray-600">
            ពួកយើងស្វាគមន៍រាល់សំណួរ មតិយោបល់ និងការចែករំលែកចំណេះដឹង។
          </p>

          <div className="mt-8 grid gap-4">
            <article className="rounded-2xl border border-heritage-gold/20 bg-heritage-gold/5 p-6">
              <h3 className="text-lg font-bold text-heritage-primary">Email</h3>
              <a
                href="mailto:khmer-heritage@gmail.com"
                className="mt-2 inline-block text-heritage-accent underline underline-offset-4 hover:text-heritage-primary"
              >
                khmer-heritage@gmail.com
              </a>
            </article>

            <article className="rounded-2xl border border-heritage-gold/20 bg-heritage-gold/5 p-6">
              <h3 className="text-lg font-bold text-heritage-primary">
                General Inquiries
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Questions, feedback and suggestions.
              </p>
            </article>

            <article className="rounded-2xl border border-heritage-gold/20 bg-heritage-gold/5 p-6">
              <h3 className="text-lg font-bold text-heritage-primary">
                Response Information
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                We appreciate every message from our readers.
              </p>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="contact-form-title"
          className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
        >
          <h2
            id="contact-form-title"
            className="text-2xl font-bold text-heritage-primary sm:text-3xl"
          >
            Send Us a Message
          </h2>
          <p className="mt-3 leading-8 text-gray-600">
            បំពេញព័ត៌មានខាងក្រោម ដើម្បីចែករំលែកសាររបស់អ្នក។
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block font-semibold text-heritage-text"
              >
                Name
              </label>
              <input
                onChange={() => setSubmitted(false)}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-heritage-gold focus:ring-2 focus:ring-heritage-gold/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block font-semibold text-heritage-text"
              >
                Email
              </label>
              <input
                onChange={() => setSubmitted(false)}
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-heritage-gold focus:ring-2 focus:ring-heritage-gold/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-semibold text-heritage-text"
              >
                Subject
              </label>
              <input
                onChange={() => setSubmitted(false)}
                id="contact-subject"
                name="subject"
                type="text"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-heritage-gold focus:ring-2 focus:ring-heritage-gold/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-semibold text-heritage-text"
              >
                Message
              </label>
              <textarea
                onChange={() => setSubmitted(false)}
                id="contact-message"
                name="message"
                rows="5"
                required
                className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-heritage-gold focus:ring-2 focus:ring-heritage-gold/20"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-heritage-primary px-6 py-3 font-semibold text-white transition hover:bg-heritage-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold focus-visible:ring-offset-2"
            >
              Send Message
            </button>

            {submitted && (
              <p
                role="status"
                className="rounded-lg border border-green-200 bg-green-50 p-4 leading-7 text-green-800"
              >
                Thank you! Your form passed validation. This UI-only demo does
                not send or store messages yet.
              </p>
            )}
          </form>
        </section>
      </main>
    </div>
  );
}

export default Contact;
