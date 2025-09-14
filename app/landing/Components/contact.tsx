"use client";

import React, { useState, useEffect, useRef, memo, ChangeEvent, FormEvent } from 'react';
import { motion, useAnimation, useInView, useMotionTemplate, useMotionValue, animate } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Github, 
  Linkedin, 
  Instagram, 
  Twitter,
  MessageCircle,
  Clock,
  Globe,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

// Utility function
const cn = (...classes: (string | undefined)[]) => {
  return classes.filter(Boolean).join(' ');
};

// BoxReveal Component
const BoxReveal = memo(function BoxReveal({
  children,
  width = 'fit-content',
  boxColor = '#3b82f6',
  duration = 0.5,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  width?: string;
  boxColor?: string;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const mainControls = useAnimation();
  const slideControls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      slideControls.start('visible');
      mainControls.start('visible');
    }
  }, [isInView, mainControls, slideControls]);

  return (
    <div
      ref={ref}
      style={{ position: 'relative', width, overflow: 'hidden' }}
      className={className}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial='hidden'
        animate={mainControls}
        transition={{ duration, delay: delay + 0.25 }}
      >
        {children}
      </motion.div>
      <motion.div
        variants={{ hidden: { left: 0 }, visible: { left: '100%' } }}
        initial='hidden'
        animate={slideControls}
        transition={{ duration, ease: 'easeIn', delay }}
        style={{
          position: 'absolute',
          top: 4,
          bottom: 4,
          left: 0,
          right: 0,
          zIndex: 20,
          background: boxColor,
          borderRadius: 4,
        }}
      />
    </div>
  );
});

// Animated Input Component
const AnimatedInput = memo(function AnimatedInput({
  className,
  type = "text",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const radius = 100;
  const [visible, setVisible] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      style={{
        background: useMotionTemplate`
          radial-gradient(
            ${visible ? radius + 'px' : '0px'} circle at ${mouseX}px ${mouseY}px,
            #3b82f6,
            transparent 80%
          )
        `,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className='group/input rounded-lg p-[2px] transition duration-300'
    >
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-lg border-none bg-gray-50 dark:bg-gray-800 px-4 py-2 text-sm text-black dark:text-white transition duration-400 placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    </motion.div>
  );
});

// Animated Textarea Component
const AnimatedTextarea = memo(function AnimatedTextarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const radius = 100;
  const [visible, setVisible] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      style={{
        background: useMotionTemplate`
          radial-gradient(
            ${visible ? radius + 'px' : '0px'} circle at ${mouseX}px ${mouseY}px,
            #3b82f6,
            transparent 80%
          )
        `,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className='group/input rounded-lg p-[2px] transition duration-300'
    >
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-lg border-none bg-gray-50 dark:bg-gray-800 px-4 py-3 text-sm text-black dark:text-white transition duration-400 placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 resize-none",
          className
        )}
        {...props}
      />
    </motion.div>
  );
});

// Hero Section
const ContactHero = () => {
  const COLORS = ["#13FFAA", "#1E67C6", "#CE84CF", "#DD335C"];
  const color = useMotionValue(COLORS[0]);

  useEffect(() => {
    animate(color, COLORS, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, [color]);

  const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, #020617 50%, ${color})`;

  return (
    <motion.section
      style={{ backgroundImage }}
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gray-950 px-4 py-24 text-white"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <BoxReveal boxColor="#3b82f6" duration={0.8}>
          <span className="mb-4 inline-block rounded-full bg-blue-600/20 px-4 py-2 text-sm font-medium text-blue-300 border border-blue-600/30">
            Get In Touch
          </span>
        </BoxReveal>
        
        <BoxReveal boxColor="#3b82f6" duration={0.8} delay={0.2}>
          <h1 className="mb-6 bg-gradient-to-br from-white to-gray-300 bg-clip-text text-5xl font-bold leading-tight text-transparent sm:text-6xl md:text-7xl">
            Let's Build Something
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h1>
        </BoxReveal>

        <BoxReveal boxColor="#3b82f6" duration={0.8} delay={0.4}>
          <p className="mb-8 text-xl leading-relaxed text-gray-300 max-w-2xl mx-auto">
            Have a project in mind? Want to collaborate? Or just want to say hello? 
            We'd love to hear from you.
          </p>
        </BoxReveal>
      </div>

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-16 h-16 bg-blue-500/20 rounded-lg backdrop-blur-sm border border-blue-500/30"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-20 w-12 h-12 bg-purple-500/20 rounded-full backdrop-blur-sm border border-purple-500/30"
        />
        <motion.div
          animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-40 left-20 w-20 h-20 bg-green-500/20 rounded-xl backdrop-blur-sm border border-green-500/30"
        />
      </div>
    </motion.section>
  );
};

// Contact Form Component
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  if (isSubmitted) {
    return (
      <BoxReveal boxColor="#10b981" duration={0.8}>
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Message Sent Successfully!
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Thank you for reaching out. We'll get back to you within 24 hours.
          </p>
        </div>
      </BoxReveal>
    );
  }

  return (
    <BoxReveal boxColor="#3b82f6" duration={0.8}>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Send us a message
        </h3>
        
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Name *
              </label>
              <AnimatedInput
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email *
              </label>
              <AnimatedInput
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Subject *
            </label>
            <AnimatedInput
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Message *
            </label>
            <AnimatedTextarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project or question..."
              required
            />
          </div>
          
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-300",
              isSubmitting 
                ? "opacity-70 cursor-not-allowed" 
                : "hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl"
            )}
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </>
            )}
          </motion.button>
        </div>
      </form>
    </BoxReveal>
  );
};

// Contact Information Component
const ContactInfo = () => {
  const contactDetails = [
    {
      icon: Mail,
      title: "Email Us",
      info: "hello@visualnextjs.com",
      description: "Send us an email anytime",
      href: "mailto:hello@visualnextjs.com"
    },
    {
      icon: Phone,
      title: "Call Us",
      info: "+1 (555) 123-4567",
      description: "Mon-Fri 9am-6pm EST",
      href: "tel:+15551234567"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      info: "San Francisco, CA",
      description: "Silicon Valley, USA",
      href: "#"
    }
  ];

  return (
    <div className="space-y-6">
      <BoxReveal boxColor="#3b82f6" duration={0.6}>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Contact Information
        </h3>
      </BoxReveal>
      
      {contactDetails.map((item, index) => (
        <BoxReveal key={index} boxColor="#3b82f6" duration={0.6} delay={index * 0.1}>
          <a
            href={item.href}
            className="block p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  {item.title}
                </h4>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">
                  {item.info}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300" />
            </div>
          </a>
        </BoxReveal>
      ))}
    </div>
  );
};

// Social Media Links Component
const SocialMediaSection = () => {
  const socials = [
    { 
      icon: Github, 
      name: "GitHub", 
      href: "https://github.com/visualnextjs",
      description: "Check out our open source projects",
      color: "hover:bg-gray-700"
    },
    { 
      icon: Linkedin, 
      name: "LinkedIn", 
      href: "https://linkedin.com/company/visualnextjs",
      description: "Connect with us professionally",
      color: "hover:bg-blue-600"
    },
    { 
      icon: Twitter, 
      name: "Twitter", 
      href: "https://twitter.com/visualnextjs",
      description: "Follow us for updates and tips",
      color: "hover:bg-blue-400"
    },
    { 
      icon: Instagram, 
      name: "Instagram", 
      href: "https://instagram.com/visualnextjs",
      description: "Behind the scenes content",
      color: "hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500"
    }
  ];

  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <BoxReveal boxColor="#3b82f6" duration={0.6}>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Follow Us
          </h3>
        </BoxReveal>
        <BoxReveal boxColor="#3b82f6" duration={0.6} delay={0.1}>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Stay connected and get the latest updates
          </p>
        </BoxReveal>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {socials.map((social, index) => (
          <BoxReveal key={index} boxColor="#3b82f6" duration={0.6} delay={index * 0.1}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group text-center"
            >
              <div className={cn(
                "w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center transition-all duration-300 group-hover:scale-110",
                social.color
              )}>
                <social.icon className="w-8 h-8 text-gray-600 dark:text-gray-300 group-hover:text-white transition-colors duration-300" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {social.name}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {social.description}
              </p>
            </a>
          </BoxReveal>
        ))}
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection = () => {
  const faqs = [
    {
      question: "How quickly do you respond to inquiries?",
      answer: "We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call us directly."
    },
    {
      question: "Do you offer custom development services?",
      answer: "Yes! We offer custom development services for businesses looking to build unique solutions with Visual Next.js Builder."
    },
    {
      question: "Can you help with existing Next.js projects?",
      answer: "Absolutely. We can help migrate existing Next.js projects to our visual builder or provide consulting services."
    },
    {
      question: "What's the best way to get support?",
      answer: "For technical support, use our in-app help system. For business inquiries, email us or fill out the contact form above."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <BoxReveal boxColor="#3b82f6" duration={0.6}>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h3>
        </BoxReveal>
        <BoxReveal boxColor="#3b82f6" duration={0.6} delay={0.1}>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Quick answers to common questions
          </p>
        </BoxReveal>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <BoxReveal key={index} boxColor="#3b82f6" duration={0.6} delay={index * 0.1}>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-300"
              >
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                  {faq.question}
                </h4>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <MessageCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-6 pt-0 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            </div>
          </BoxReveal>
        ))}
      </div>
    </section>
  );
};

// Office Hours Component
const OfficeHours = () => {
  const hours = [
    { day: "Monday - Friday", time: "9:00 AM - 6:00 PM EST" },
    { day: "Saturday", time: "10:00 AM - 4:00 PM EST" },
    { day: "Sunday", time: "Closed" }
  ];

  return (
    <BoxReveal boxColor="#3b82f6" duration={0.6}>
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-center mb-4">
          <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-3" />
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
            Office Hours
          </h4>
        </div>
        <div className="space-y-2">
          {hours.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-gray-700 dark:text-gray-300">{item.day}</span>
              <span className="text-gray-600 dark:text-gray-400 font-medium">{item.time}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-blue-200 dark:border-blue-700">
          <div className="flex items-center text-sm text-blue-600 dark:text-blue-400">
            <Globe className="w-4 h-4 mr-2" />
            <span>Available worldwide via video call</span>
          </div>
        </div>
      </div>
    </BoxReveal>
  );
};

// Main Contact Page Component
const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <ContactHero />
      
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            
            {/* Contact Info Sidebar */}
            <div className="space-y-8">
              <ContactInfo />
              <OfficeHours />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <SocialMediaSection />
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <FAQSection />
        </div>
      </section>
    </div>
  );
};

export default ContactPage;