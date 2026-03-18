import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { RiMailLine, RiUserLine, RiMessage2Line, RiArrowRightLine, RiPhoneLine, RiMapPinLine } from 'react-icons/ri';
import Button from '../ui/Button/Button';
import { contactService } from '../../services/api';
import { useFormValidation } from '../../hooks';
import { staggerContainer, staggerItem, viewportConfig } from '../../animations/variants';

const contactInfo = [
  {
    icon: <RiMailLine size={20} />,
    label: 'Email Us',
    value: 'hello@duravital.com',
  },
  {
    icon: <RiPhoneLine size={20} />,
    label: 'Call Us',
    value: '+91 7703912918',
  },
  {
    icon: <RiMapPinLine size={20} />,
    label: 'Headquarters',
    value: 'Fit Food Supplements, Faridabad, Haryana, India',
  },
];

const ContactSection = () => {
  const [loading, setLoading] = useState(false);
  const { values, errors, touched, handleChange, handleBlur, isValid, reset } =
    useFormValidation({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid()) {
      toast.error('Please fix the errors before submitting.');
      return;
    }
    setLoading(true);
    try {
      await contactService.sendMessage(values);
      toast.success('Message sent! We\'ll get back to you within 24 hours.', { duration: 5000 });
      reset();
    } catch (err) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full bg-transparent border-b-2 ${
      errors[field] && touched[field]
        ? 'border-brand-red'
        : 'border-white/20 focus:border-brand-red'
    } py-4 text-white placeholder-white/30 font-body text-sm outline-none transition-colors duration-300`;

  return (
    <section className="py-24 lg:py-32 bg-brand-footer relative overflow-hidden">
      {/* BG accent */}
      <div className="absolute top-0 left-0 w-1 h-full bg-brand-red opacity-80" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-brand-red/5 blur-[100px]" />
        <div className="absolute -left-32 -bottom-32 w-96 h-96 rounded-full bg-brand-red/5 blur-[100px]" />
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* LEFT: Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex flex-col gap-8"
          >
            <div>
              <motion.div variants={staggerItem} className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-brand-red" />
                <span className="font-display text-xs tracking-[0.3em] text-white/40 uppercase">
                  Contact
                </span>
              </motion.div>
              <motion.h2 variants={staggerItem} className="font-heading text-section text-white leading-none">
                GET IN <span className="text-brand-red">TOUCH</span>
              </motion.h2>
              <motion.p variants={staggerItem} className="text-white/50 font-body text-sm mt-4 max-w-sm leading-relaxed">
                Have questions about our formulas, wholesale inquiries, or just want to talk performance? We're here for you.
              </motion.p>
            </div>

            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportConfig} className="flex flex-col gap-6">
              {contactInfo.map((info, i) => (
                <motion.div key={i} variants={staggerItem} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red flex-shrink-0 group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <div className="font-display text-[10px] tracking-[0.25em] uppercase text-white/30 mb-0.5">
                      {info.label}
                    </div>
                    <div className="text-white font-body text-sm">{info.value}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
              {/* Name */}
              <div className="relative">
                <div className="flex items-center gap-3 mb-1">
                  <RiUserLine className="text-white/30" size={14} />
                  <label className="font-display text-[10px] tracking-[0.25em] uppercase text-white/40">
                    Full Name
                  </label>
                </div>
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="John Doe"
                  className={inputClass('name')}
                />
                {errors.name && touched.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-brand-red text-xs mt-1 font-body"
                  >
                    {errors.name}
                  </motion.p>
                )}
              </div>

              {/* Email */}
              <div className="relative">
                <div className="flex items-center gap-3 mb-1">
                  <RiMailLine className="text-white/30" size={14} />
                  <label className="font-display text-[10px] tracking-[0.25em] uppercase text-white/40">
                    Email Address
                  </label>
                </div>
                <input
                  type="email"
                  name="email"
                  id="contact-email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="john@example.com"
                  className={inputClass('email')}
                />
                {errors.email && touched.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-brand-red text-xs mt-1 font-body"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </div>

              {/* Message */}
              <div className="relative">
                <div className="flex items-center gap-3 mb-1">
                  <RiMessage2Line className="text-white/30" size={14} />
                  <label className="font-display text-[10px] tracking-[0.25em] uppercase text-white/40">
                    Message
                  </label>
                </div>
                <textarea
                  name="message"
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell us how we can help..."
                  className={`${inputClass('message')} resize-none`}
                />
                {errors.message && touched.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-brand-red text-xs mt-1 font-body"
                  >
                    {errors.message}
                  </motion.p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                icon={<RiArrowRightLine size={18} />}
                className="self-start"
              >
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
