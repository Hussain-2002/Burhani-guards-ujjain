"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // ✅ typed event for Input or Textarea
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Contact Form Data:", formData);
    // TODO: connect to API route or email service
  };

  return (
    <section className="w-full flex items-center justify-center py-12 px-4 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-xl rounded-2xl bg-white/10 backdrop-blur-md p-8 shadow-lg"
      >
        <h1 className="text-3xl font-bold text-center mb-6">Contact Us</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <Input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="bg-transparent text-white placeholder:text-gray-300 border-gray-400"
          />

          {/* Email */}
          <Input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="bg-transparent text-white placeholder:text-gray-300 border-gray-400"
          />

          {/* Subject */}
          <Input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            className="bg-transparent text-white placeholder:text-gray-300 border-gray-400"
          />

          {/* Message */}
          <Textarea
            name="message"
            placeholder="Message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="bg-transparent text-white placeholder:text-gray-300 border-gray-400"
          />

          {/* Submit */}
          <Button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-900 text-white"
          >
            Send Message
          </Button>
        </form>
      </motion.div>
    </section>
  );
}
