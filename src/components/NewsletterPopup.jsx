"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IoMdClose } from "react-icons/io";
import { HiMail } from "react-icons/hi";

const NewsletterPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    // Show popup after 5 seconds if not already subscribed
    const hasSubscribed = localStorage.getItem("newsletter_subscribed");
    const hasDismissed = sessionStorage.getItem("newsletter_dismissed");

    if (!hasSubscribed && !hasDismissed) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("newsletter_dismissed", "true");
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: "success", message: "Successfully subscribed!" });
        setEmail("");
        localStorage.setItem("newsletter_subscribed", "true");
        setTimeout(() => {
          setIsVisible(false);
        }, 2000);
      } else {
        setStatus({
          type: "error",
          message: data.message || "Failed to subscribe",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-4 right-4 z-50"
        >
          <div
            className={`bg-navy/95 backdrop-blur-sm border border-aqua/30 rounded-lg shadow-xl ${isMinimized ? "w-12 h-12" : "w-72"}`}
          >
            {isMinimized ? (
              <button
                onClick={handleMinimize}
                className="w-full h-full flex items-center justify-center text-aqua hover:text-mint transition-colors"
              >
                <HiMail className="w-5 h-5" />
              </button>
            ) : (
              <>
                <div className="flex items-center justify-between px-4 py-2 border-b border-aqua/20">
                  <h3 className="text-sm font-medium text-white">Newsletter</h3>
                  <button
                    onClick={handleClose}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    <IoMdClose className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4">
                  <p className="text-neutral-300 text-xs mb-3">
                    Weekly tech insights
                  </p>

                  <form onSubmit={handleSubscribe} className="space-y-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="w-full px-3 py-2 bg-primary/50 border border-aqua/30 rounded text-white text-xs placeholder-neutral-500 focus:outline-none focus:border-aqua transition-colors"
                    />

                    {status.message && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={`text-xs p-2 rounded ${
                          status.type === "success"
                            ? "bg-mint/10 text-mint"
                            : "bg-coral/10 text-coral"
                        }`}
                      >
                        {status.message}
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full px-3 py-2 bg-aqua hover:bg-mint text-primary text-xs font-medium rounded transition-colors disabled:opacity-50"
                    >
                      {isLoading ? "..." : "Subscribe"}
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NewsletterPopup;
