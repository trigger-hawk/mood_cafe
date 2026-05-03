'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, CheckCircle } from 'lucide-react';

export default function Booking() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    name: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <section id="booking" className="py-24 bg-bg-dark text-bg-light relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-gradient-start opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-primary opacity-10 blur-3xl"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Book a Table</h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-bg-light/70 max-w-2xl mx-auto">
            Reserve your spot for a perfect coffee experience or a cozy evening.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <CheckCircle className="w-20 h-20 text-gold mx-auto mb-6" />
              <h3 className="font-serif text-3xl mb-4">Reservation Confirmed!</h3>
              <p className="text-bg-light/80 mb-8">
                Thank you, {formData.name}. We look forward to seeing you on {formData.date} at {formData.time}.
              </p>
              <button 
                onClick={() => {
                  setIsSuccess(false);
                  setStep(1);
                  setFormData({ date: '', time: '', guests: '2', name: '', phone: '' });
                }}
                className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Book Another Table
              </button>
            </motion.div>
          ) : (
            <>
              {/* Progress Bar */}
              <div className="flex justify-between mb-12 relative">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -z-10 -translate-y-1/2"></div>
                <div 
                  className="absolute top-1/2 left-0 h-0.5 bg-gold -z-10 -translate-y-1/2 transition-all duration-500"
                  style={{ width: `${((step - 1) / 2) * 100}%` }}
                ></div>
                
                {[1, 2, 3].map((i) => (
                  <div 
                    key={i}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors duration-300 ${
                      step >= i ? 'bg-gold text-bg-dark' : 'bg-bg-dark border-2 border-white/20 text-white/50'
                    }`}
                  >
                    {i}
                  </div>
                ))}
              </div>

              <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h3 className="text-2xl font-serif mb-6 text-center">When will you join us?</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-bg-light/70 mb-2 flex items-center">
                            <Calendar className="w-4 h-4 mr-2" /> Date
                          </label>
                          <input
                            type="date"
                            name="date"
                            required
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-bg-light focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-bg-light/70 mb-2 flex items-center">
                            <Clock className="w-4 h-4 mr-2" /> Time
                          </label>
                          <select
                            name="time"
                            required
                            value={formData.time}
                            onChange={handleChange}
                            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-bg-light focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent [&>option]:text-bg-dark"
                          >
                            <option value="">Select a time</option>
                            <option value="08:00">08:00</option>
                            <option value="09:00">09:00</option>
                            <option value="10:00">10:00</option>
                            <option value="11:00">11:00</option>
                            <option value="12:00">12:00</option>
                            <option value="13:00">13:00</option>
                            <option value="14:00">14:00</option>
                            <option value="15:00">15:00</option>
                            <option value="16:00">16:00</option>
                            <option value="17:00">17:00</option>
                            <option value="18:00">18:00</option>
                            <option value="19:00">19:00</option>
                            <option value="20:00">20:00</option>
                            <option value="21:00">21:00</option>
                          </select>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h3 className="text-2xl font-serif mb-6 text-center">How many guests?</h3>
                      <div>
                        <label className="block text-sm font-medium text-bg-light/70 mb-2 flex items-center">
                          <Users className="w-4 h-4 mr-2" /> Number of Guests
                        </label>
                        <select
                          name="guests"
                          required
                          value={formData.guests}
                          onChange={handleChange}
                          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-bg-light focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent [&>option]:text-bg-dark"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                            <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                          ))}
                          <option value="9+">9+ People (Contact us)</option>
                        </select>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h3 className="text-2xl font-serif mb-6 text-center">Your Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-bg-light/70 mb-2">Name</label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-bg-light focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent placeholder-white/30"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-bg-light/70 mb-2">Phone Number</label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+992 XX XXX XXXX"
                            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-bg-light focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent placeholder-white/30"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-10 flex justify-between">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 bg-transparent border border-white/20 rounded-xl font-medium hover:bg-white/5 transition-colors"
                    >
                      Back
                    </button>
                  ) : <div></div>}
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-gold text-bg-dark rounded-xl font-bold hover:bg-gold/90 transition-colors disabled:opacity-70 flex items-center"
                  >
                    {isSubmitting ? 'Processing...' : step === 3 ? 'Confirm Booking' : 'Next Step'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
