"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from "lucide-react";
import { HOTEL_INFO } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapSection } from "@/components/sections/map-section";
import { generateWhatsAppLink } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-28 pb-24 bg-gray-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-4">
            Get In Touch
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            Contact <span className="gold-gradient-text">Hotel Sai Plaza</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Have questions about room bookings, banquet hall reservations, dining, or station transfers? We are here 24/7 to assist you.
          </p>
        </div>

        {/* Contact Form & Quick Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Quick Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl glass-card border border-gold-500/30 space-y-6">
              <h3 className="font-serif font-bold text-2xl text-gray-900 dark:text-white border-l-4 border-gold-500 pl-3">
                Contact Information
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="block text-gray-900 dark:text-white">Hotel Location</strong>
                    <span className="text-gray-600 dark:text-gray-400">{HOTEL_INFO.location}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-gold-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="block text-gray-900 dark:text-white">Front Desk Helpline</strong>
                    <a href={`tel:${HOTEL_INFO.phone}`} className="text-gold-500 hover:underline">
                      {HOTEL_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-gold-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="block text-gray-900 dark:text-white">Email Address</strong>
                    <a href={`mailto:${HOTEL_INFO.email}`} className="text-gold-500 hover:underline">
                      {HOTEL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-gold-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="block text-gray-900 dark:text-white">Operating Hours</strong>
                    <span className="text-gray-600 dark:text-gray-400">{HOTEL_INFO.workingHours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                <a
                  href={generateWhatsAppLink("Hello Hotel Sai Plaza! I would like to make an inquiry.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button variant="gold" className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
                    <MessageSquare className="w-5 h-5" />
                    <span>Chat on WhatsApp Directly</span>
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl glass-card border border-gold-500/30">
              <h3 className="font-serif font-bold text-2xl text-gray-900 dark:text-white mb-6">
                Send Us a Message
              </h3>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white">Message Sent Successfully!</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Thank you for reaching out to Hotel Sai Plaza. Our support team will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        {...register("name")}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        {...register("phone")}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        {...register("email")}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                        Subject *
                      </label>
                      <input
                        type="text"
                        {...register("subject")}
                        placeholder="Room Booking / Banquet Hall"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      />
                      {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                      Your Message *
                    </label>
                    <textarea
                      rows={4}
                      {...register("message")}
                      placeholder="Tell us about your trip dates or event details..."
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
                  </div>

                  <Button type="submit" variant="gold" size="lg" disabled={isSubmitting} className="w-full justify-center gap-2">
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Sending..." : "Submit Message"}</span>
                  </Button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Map */}
        <MapSection />

      </div>
    </div>
  );
}
