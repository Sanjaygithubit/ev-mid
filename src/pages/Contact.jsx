import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SITE_CONFIG } from "../config/site";
import emailjs from "@emailjs/browser";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const IconBox = ({ children }) => (
  <div className="bg-primary/10 p-3 rounded-xl text-primary text-lg">
    {children}
  </div>
);

export default function Contact() {
  const { contact, social, googleMaps, emailjs: emailjsConfig } = SITE_CONFIG;
  const [searchParams] = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [messageValue, setMessageValue] = useState('');
  
  useEffect(() => {
    const product = searchParams.get('product');
    if (product) {
      setMessageValue(`I am interested in ${product}. Please share more details including pricing and availability.`);
    }
  }, [searchParams]);

  return (
    <>
      <Helmet>
        <title>Contact Us - Om EV Motors | Get in Touch for EV Spare Parts Chennai</title>
        <meta name="description" content="Contact Om EV Motors in Chennai for all your EV spare parts needs. Get expert callback, visit our store at Kodungaiyur, or call +91 7397 711 169. We offer genuine EV batteries, chargers, and conversion kits." />
        <meta name="keywords" content="contact Om EV Motors, EV parts Chennai, EV spare parts dealer, electric vehicle parts Tamil Nadu, EV battery shop Kodungaiyur" />
        <link rel="canonical" href="https://omevmotors.com/contact" />
      </Helmet>
      {/* HEADER */}
      <section className="bg-navy py-24 text-white text-center">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-5xl font-bold"
        >
          Get in Touch for <span className="text-primary">Om EV Motors</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          className="mt-4 text-slate-300"
        >
          We're here to help with all your EV spare part needs
        </motion.p>
      </section>

      {/* CONTENT */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">

          {/* LEFT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl border p-8 space-y-8"
          >
            <h3 className="text-xl font-semibold">Contact Information</h3>

            <div className="flex gap-4">
              <IconBox>📍</IconBox>
              <div>
                <p className="font-medium">Address</p>
                <p className="text-sm text-muted">
                  {contact.address.street}<br />
                  {contact.address.area}, {contact.address.city} {contact.address.pincode}<br />
                  {contact.address.state}, {contact.address.country}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <IconBox>📞</IconBox>
              <div>
                <p className="font-medium">Phone</p>
                {contact.phone.map((phone) => (
                  <p key={phone} className="text-sm text-muted">
                    <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-primary transition">
                      {phone}
                    </a>
                  </p>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <IconBox>✉️</IconBox>
              <div>
                <p className="font-medium">Email</p>
                {contact.email.map((email) => (
                  <p key={email} className="text-sm text-muted">
                    <a href={`mailto:${email}`} className="hover:text-primary transition">
                      {email}
                    </a>
                  </p>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <IconBox>⏰</IconBox>
              <div>
                <p className="font-medium">Business Hours</p>
                <p className="text-sm text-muted">
                  Mon – Sat: {contact.businessHours.weekdays}<br />
                  Sunday: {contact.businessHours.weekend}
                </p>
              </div>
            </div>

            {/* MAP */}
            <div className="mt-6 rounded-xl overflow-hidden border h-[260px]">
              <iframe
                title="Google Map"
                src={googleMaps}
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl border p-8"
          >
            <h3 className="text-xl font-semibold mb-6">Get Expert CallBack</h3>

            <form className="space-y-5" onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);
              setSubmitStatus({ type: '', message: '' });
              
              const formData = new FormData(e.target);
              const name = formData.get('name');
              const phone = formData.get('phone');
              const email = formData.get('email');
              const message = formData.get('message');
              
              try {
                await emailjs.send(
                  emailjsConfig.serviceId,
                  emailjsConfig.templateId,
                  {
                    from_name: name,
                    from_email: email,
                    phone: phone,
                    message: message,
                    to_email: contact.email[0]
                  },
                  emailjsConfig.publicKey
                );
                
                setSubmitStatus({ 
                  type: 'success', 
                  message: 'Thank you! Your message has been sent successfully. We will get back to you soon.' 
                });
                e.target.reset();
              } catch (error) {
                setSubmitStatus({ 
                  type: 'error', 
                  message: 'Sorry, there was an error sending your message. Please try again or contact us directly.' 
                });
              } finally {
                setIsSubmitting(false);
              }
            }}>
              <input 
                name="name"
                className="w-full border rounded-xl px-4 py-3" 
                placeholder="Full Name *" 
                required 
              />
              <input 
                name="email"
                type="email"
                className="w-full border rounded-xl px-4 py-3" 
                placeholder="Email Address *" 
                required 
              />
              <input 
                name="phone"
                type="tel"
                className="w-full border rounded-xl px-4 py-3" 
                placeholder="Phone Number *" 
                required 
              />
              
              <textarea
                name="message"
                rows="4"
                value={messageValue}
                onChange={(e) => setMessageValue(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
                placeholder="Tell us about your requirement..."
                required
              />

              {/* SUBMIT CTA — SWEEP */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  relative overflow-hidden
                  w-full
                  bg-primary text-white
                  py-3 rounded-xl font-medium
                  after:absolute after:inset-0
                  after:bg-white/15 after:translate-x-[-100%]
                  hover:after:translate-x-0
                  after:transition after:duration-300
                  disabled:opacity-50 disabled:cursor-not-allowed
                "
              >
                <span className="relative z-10">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </span>
              </button>
              
              {/* Status Messages */}
              {submitStatus.message && (
                <div className={`p-4 rounded-xl ${
                  submitStatus.type === 'success' 
                    ? 'bg-green-50 text-green-700 border border-green-200' 
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}>
                  {submitStatus.message}
                </div>
              )}
            </form>
          </motion.div>
        </div>

        {/* WHATSAPP CTA */}
        <div className="max-w-7xl mx-auto px-6 mt-14">
          <div className="bg-primary rounded-2xl p-10 text-center text-white">
            <h3 className="text-2xl font-bold">Prefer to Chat?</h3>
            <p className="mt-2 mb-6">Get instant responses on WhatsApp</p>

            {/* WHATSAPP CTA — SWEEP */}
            <a
              href={social.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="
                relative overflow-hidden
                inline-block
                bg-white text-primary
                px-8 py-3 rounded-xl font-semibold
                after:absolute after:inset-0
                after:bg-primary/10 after:translate-x-[-100%]
                hover:after:translate-x-0
                after:transition after:duration-300
              "
            >
              <span className="relative z-10">
                Chat on WhatsApp
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}