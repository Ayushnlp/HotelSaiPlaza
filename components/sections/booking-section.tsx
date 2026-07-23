"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Calendar, Users, BedDouble, Phone, Mail, User, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";
import { HOTEL_INFO, ROOMS_DATA } from "@/lib/constants";
import { generateWhatsAppLink, formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid 10-digit phone number"),
  email: z.string().email("Please enter a valid email address"),
  checkIn: z.string().min(1, "Select check-in date"),
  checkOut: z.string().min(1, "Select check-out date"),
  guests: z.string().min(1, "Select number of guests"),
  roomType: z.string().min(1, "Select room type"),
  specialRequests: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export const BookingSection = ({ defaultRoom }: { defaultRoom?: string }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<BookingFormValues | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      guests: "2 Adults",
      roomType: defaultRoom || "Deluxe Room",
      checkIn: new Date().toISOString().split("T")[0],
      checkOut: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    },
  });

  const selectedRoomType = watch("roomType");
  const selectedRoomObj = ROOMS_DATA.find((r) => r.name === selectedRoomType) || ROOMS_DATA[0];

  const onSubmit = (data: BookingFormValues) => {
    setSubmittedData(data);
    setIsSubmitted(true);
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-luxury-dark relative overflow-hidden" id="booking-form">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge variant="gold" className="mb-4">
              Direct Reservation
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
              Book Your <span className="gold-gradient-text">Luxury Stay</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
              Reserve your room directly at Hotel Sai Plaza for best rate guarantee & complimentary breakfast.
            </p>
          </div>

          {/* Form Card */}
          <div className="p-8 sm:p-12 rounded-3xl glass-card border border-gold-500/30 shadow-2xl relative">
            {isSubmitted && submittedData ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center border-2 border-emerald-500">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 dark:text-white">
                  Reservation Request Received!
                </h3>
                <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
                  Thank you, <strong className="text-gold-500">{submittedData.name}</strong>. Our front desk manager will contact you at <strong>{submittedData.phone}</strong> within 15 minutes to confirm your <strong>{submittedData.roomType}</strong>.
                </p>

                <div className="p-6 rounded-2xl bg-gold-500/10 border border-gold-500/30 max-w-md mx-auto text-left text-xs sm:text-sm text-gray-800 dark:text-gray-200 space-y-2">
                  <p><strong>Check-In:</strong> {submittedData.checkIn}</p>
                  <p><strong>Check-Out:</strong> {submittedData.checkOut}</p>
                  <p><strong>Guests:</strong> {submittedData.guests}</p>
                  <p><strong>Estimated Rate:</strong> {formatCurrency(selectedRoomObj.price)} / night</p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                  <a
                    href={generateWhatsAppLink(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="gold" className="w-full sm:w-auto flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
                      <MessageSquare className="w-5 h-5" />
                      <span>Confirm via WhatsApp Instantly</span>
                    </Button>
                  </a>
                  <Button
                    variant="outline"
                    onClick={() => setIsSubmitted(false)}
                    className="w-full sm:w-auto"
                  >
                    Book Another Room
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Guest Details Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        {...register("name")}
                        placeholder="John Doe"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        {...register("phone")}
                        placeholder="+91 98765 43210"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        {...register("email")}
                        placeholder="john@example.com"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Dates & Guests Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Check-In */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                      Check-In Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                      <input
                        type="date"
                        {...register("checkIn")}
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    {errors.checkIn && (
                      <p className="text-xs text-red-500 mt-1">{errors.checkIn.message}</p>
                    )}
                  </div>

                  {/* Check-Out */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                      Check-Out Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                      <input
                        type="date"
                        {...register("checkOut")}
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    {errors.checkOut && (
                      <p className="text-xs text-red-500 mt-1">{errors.checkOut.message}</p>
                    )}
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                      Guests Count *
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                      <select
                        {...register("guests")}
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      >
                        <option value="1 Adult">1 Adult</option>
                        <option value="2 Adults">2 Adults</option>
                        <option value="2 Adults + 1 Child">2 Adults + 1 Child</option>
                        <option value="3 Adults">3 Adults</option>
                        <option value="4 Adults (Family)">4 Adults (Family)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Room Selection & Requests */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Room Type */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                      Select Room Type *
                    </label>
                    <div className="relative">
                      <BedDouble className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                      <select
                        {...register("roomType")}
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                      >
                        {ROOMS_DATA.map((room) => (
                          <option key={room.id} value={room.name}>
                            {room.name} ({formatCurrency(room.price)}/night)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                      Special Requests / Notes
                    </label>
                    <input
                      type="text"
                      {...register("specialRequests")}
                      placeholder="Early check-in, high floor, extra pillows..."
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                {/* Price Preview Footer */}
                <div className="p-6 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Selected Accommodation</p>
                    <p className="font-serif font-bold text-lg text-gray-900 dark:text-white">
                      {selectedRoomObj.name}
                    </p>
                    <p className="text-xs text-gold-500 font-semibold">
                      Base Rate: {formatCurrency(selectedRoomObj.price)} / night
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 w-full sm:w-auto">
                    <Button
                      type="submit"
                      variant="gold"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? "Processing..." : "Complete Booking"}
                    </Button>
                  </div>
                </div>

              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
