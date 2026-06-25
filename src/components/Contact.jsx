import { useState } from 'react';
import { Mail, Phone, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
  access_key: 'a4fc7eb4-0ec0-4ee9-9dbf-c09f3521ea21',

  subject: 'New Portfolio Inquiry',

  from_name: formData.name,

  name: formData.name,
  company: formData.company,
  email: formData.email,
  phone: formData.phone,
  message: formData.message,

  replyto: formData.email
})
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        // Reset form
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          message: ''
        });
      } else {
        setErrorMessage(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setErrorMessage('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Connection Details */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase block mb-3">
              07 / INQUIRIES & COLLABORATIONS
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark tracking-tight mb-6">
              Let's Connect
            </h2>
            <p className="text-brand-muted font-light text-sm md:text-base leading-relaxed mb-12 max-w-md">
              If you have an opening, anchoring assignment, or voice-over project, please reach out directly or send an inquiry.
            </p>

            {/* Premium Info List */}
            <div className="space-y-8">
              {/* Email */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-brand-light-gray rounded-sm flex items-center justify-center border border-brand-border group-hover:border-brand-dark transition-all duration-300">
                  <Mail className="w-5 h-5 text-brand-dark" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">
                    Email Address
                  </p>
                  <a
                    href="mailto:Priya.ap1999@gmail.com"
                    className="text-sm font-semibold text-brand-dark hover:text-brand-gold transition-colors"
                  >
                    Priya.ap1999@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-brand-light-gray rounded-sm flex items-center justify-center border border-brand-border group-hover:border-brand-dark transition-all duration-300">
                  <Phone className="w-5 h-5 text-brand-dark" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">
                    Phone Inquiry
                  </p>
                  <a
                    href="tel:+918381862219"
                    className="text-sm font-semibold text-brand-dark hover:text-brand-gold transition-colors"
                  >
                    +91 8381862219
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-brand-light-gray rounded-sm flex items-center justify-center border border-brand-border group-hover:border-brand-dark transition-all duration-300">
                  <Linkedin className="w-5 h-5 text-brand-dark" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">
                    LinkedIn Network
                  </p>
                  <a
                    href="https://www.linkedin.com/in/priya-sharma-539478261/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-brand-dark hover:text-brand-gold transition-colors"
                  >
                    linkedin.com/in/priyasharma
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Form */}
          <div className="lg:col-span-7">
            <div className="bg-brand-light-gray border border-brand-border p-6 md:p-12 relative overflow-hidden">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <CheckCircle2 className="w-16 h-16 text-brand-gold mb-6" />
                  <h3 className="font-serif text-2xl font-bold text-brand-dark mb-2">
                    Thank You!
                  </h3>
                  <p className="text-brand-muted font-light text-sm max-w-sm mb-8">
                    Your inquiry has been sent successfully. Priya Sharma will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 bg-brand-dark text-white text-xs uppercase tracking-widest font-semibold border border-brand-dark hover:bg-transparent hover:text-brand-dark transition-all duration-350"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Row 1: Name & Company */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label htmlFor="name" className="text-xs uppercase tracking-wider font-semibold text-brand-muted mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-white border border-brand-border px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none transition-colors"
                        placeholder="E.g., Jane Doe"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="company" className="text-xs uppercase tracking-wider font-semibold text-brand-muted mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="bg-white border border-brand-border px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none transition-colors"
                        placeholder="E.g., News Network"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label htmlFor="email" className="text-xs uppercase tracking-wider font-semibold text-brand-muted mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-white border border-brand-border px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none transition-colors"
                        placeholder="E.g., contact@company.com"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="phone" className="text-xs uppercase tracking-wider font-semibold text-brand-muted mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-white border border-brand-border px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none transition-colors"
                        placeholder="E.g., +91 98765 43210"
                      />
                    </div>
                  </div>

                  {/* Row 3: Message */}
                  <div className="flex flex-col">
                    <label htmlFor="message" className="text-xs uppercase tracking-wider font-semibold text-brand-muted mb-2">
                      Inquiry Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="bg-white border border-brand-border px-4 py-3 text-sm text-brand-dark focus:border-brand-dark focus:outline-none transition-colors resize-none"
                      placeholder="Describe the opportunity, program segment, or project details..."
                    />
                  </div>

                  {/* Error Message Display */}
                  {errorMessage && (
                    <div className="text-red-600 text-xs font-semibold tracking-wide text-center pt-2">
                      {errorMessage}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-brand-dark text-white text-xs uppercase tracking-widest font-semibold border border-brand-dark hover:bg-transparent hover:text-brand-dark transition-all duration-300 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
