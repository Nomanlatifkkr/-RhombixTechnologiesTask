import React from "react";
import ContactForm from "./ContactForm";
import ContactDetails from "./ContactDetails";
import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-dark text-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-mint-400 mb-3">Contact Me</h2>
        <p className="text-gray-400 text-lg">
          Let’s start a conversation. I’d love to hear about your project!
        </p>
      </motion.div>

      <div className="container mx-auto flex flex-col md:flex-row justify-between gap-10 px-6 md:px-16">
        <ContactForm />
        <ContactDetails />
      </div>
    </section>
  );
};

export default ContactSection;
