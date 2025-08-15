"use client";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";


export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };

    const sendingToast = toast.loading("Sending message...");

    try {
      await emailjs.send(
        "service_dta2a8n",   // Your EmailJS service ID
        "template_rixu3sv",  // Your template ID
        templateParams,
        "vSEs8haoIbeKtDkqb"  // Your public key
      );

      toast.success("Message sent successfully!", { id: sendingToast });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      toast.error("Failed to send message. Please try again.", { id: sendingToast });
    }
  };

  return (
    <form id="connect"
        onSubmit={handleSubmit}
        className="w-full max-w-xl mx-auto p-6 bg-black/80 backdrop-blur-md space-y-6"
      >
        
        <h2 className="text-center text-4xl font-bold leading-[5rem] tracking-[-0.02em] bg-clip-text text-transparent bg-gradient-to-b from-cyan-400 to-black-300">Let’s Connect</h2>

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Your Name</label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-neutral-900 text-white border border-neutral-700 rounded-md outline-none focus:ring-2 focus:ring-neutral-400"
        />
      </div>

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Your Email</label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-neutral-900 text-white border border-neutral-700 rounded-md outline-none focus:ring-2 focus:ring-neutral-400"
        />
      </div>

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Message</label>
        <textarea
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-neutral-900 text-white border border-neutral-700 rounded-md outline-none focus:ring-2 focus:ring-neutral-400"
        />
      </div>

<button type="submit" className="content-center text-white bg-gradient-to-r from-gray-700 to-black-400 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-gray-300 dark:focus:ring-gray-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Send Message</button>
    </form>
  );
}
