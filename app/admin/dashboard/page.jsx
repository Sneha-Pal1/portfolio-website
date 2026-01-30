"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { HiMail, HiLogout, HiUsers, HiPaperAirplane } from "react-icons/hi";

export default function AdminDashboard() {
  const [subscribers, setSubscribers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showComposer, setShowComposer] = useState(false);
  const [emailData, setEmailData] = useState({ subject: "", content: "" });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem("admin_authenticated");
    if (!isAuthenticated) {
      router.push("/admin");
      return;
    }
    fetchSubscribers();
  }, []);

  const fetchSubscribers = async () => {
    try {
      const response = await fetch("/api/admin/subscribers");
      const data = await response.json();
      if (response.ok) {
        setSubscribers(data.subscribers);
      }
    } catch (error) {
      console.error("Error fetching subscribers:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_authenticated");
    router.push("/admin");
  };

  const handleSendNewsletter = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/admin/send-newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          message: `Newsletter sent to ${data.count} subscribers!`,
        });
        setEmailData({ subject: "", content: "" });
        setTimeout(() => {
          setShowComposer(false);
          setStatus({ type: "", message: "" });
        }, 3000);
      } else {
        setStatus({
          type: "error",
          message: data.message || "Failed to send newsletter",
        });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Something went wrong" });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <nav className="border-b border-neutral-800 bg-navy/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-lavender/10 rounded-lg">
              <HiMail className="w-6 h-6 text-lavender" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-xs text-neutral-400">Newsletter Management</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-coral/10 hover:bg-coral/20 text-coral rounded-lg transition-colors"
          >
            <HiLogout className="w-4 h-4" />
            Logout
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-navy to-indigo border border-lavender/20 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <HiUsers className="w-8 h-8 text-lavender" />
              <h2 className="text-2xl font-bold text-white">
                Total Subscribers
              </h2>
            </div>
            <p className="text-4xl font-bold text-lavender">
              {subscribers.length}
            </p>
          </div>

          <div className="bg-gradient-to-br from-navy to-indigo border border-lavender/20 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <HiPaperAirplane className="w-8 h-8 text-mint" />
              <h2 className="text-2xl font-bold text-white">Send Newsletter</h2>
            </div>
            <button
              onClick={() => setShowComposer(!showComposer)}
              className="mt-3 px-5 py-2 bg-gradient-to-r from-lavender to-fuchsia hover:from-fuchsia hover:to-lavender text-white font-semibold rounded-xl transition-all"
            >
              {showComposer ? "Close Composer" : "Compose Email"}
            </button>
          </div>
        </div>

        {showComposer && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-navy to-indigo border border-lavender/20 rounded-2xl p-6 mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              Compose Newsletter
            </h2>
            <form onSubmit={handleSendNewsletter} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={emailData.subject}
                  onChange={(e) =>
                    setEmailData({ ...emailData, subject: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 bg-primary/50 border border-lavender/20 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:border-lavender"
                  placeholder="Newsletter subject..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">
                  Content
                </label>
                <textarea
                  value={emailData.content}
                  onChange={(e) =>
                    setEmailData({ ...emailData, content: e.target.value })
                  }
                  required
                  rows={10}
                  className="w-full px-4 py-3 bg-primary/50 border border-lavender/20 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:border-lavender resize-none"
                  placeholder="Write your newsletter content here..."
                />
              </div>

              {status.message && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`text-sm p-3 rounded-xl ${
                    status.type === "success"
                      ? "bg-mint/10 text-mint border border-mint/20"
                      : "bg-coral/10 text-coral border border-coral/20"
                  }`}
                >
                  {status.message}
                </motion.div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full px-5 py-3 bg-gradient-to-r from-lavender to-fuchsia hover:from-fuchsia hover:to-lavender text-white font-semibold rounded-xl transition-all disabled:opacity-50"
              >
                {sending
                  ? "Sending..."
                  : `Send to ${subscribers.length} Subscribers`}
              </button>
            </form>
          </motion.div>
        )}

        <div className="bg-gradient-to-br from-navy to-indigo border border-lavender/20 rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4">
            Subscribers List
          </h2>
          {isLoading ? (
            <p className="text-neutral-400">Loading subscribers...</p>
          ) : subscribers.length === 0 ? (
            <p className="text-neutral-400">No subscribers yet.</p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {subscribers.map((sub) => (
                <div
                  key={sub._id}
                  className="flex items-center justify-between p-4 bg-primary/30 border border-lavender/10 rounded-xl hover:bg-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-lavender/10 rounded-lg">
                      <HiMail className="w-4 h-4 text-lavender" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{sub.email}</p>
                      <p className="text-xs text-neutral-400">
                        Subscribed:{" "}
                        {new Date(sub.subscribedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      sub.active
                        ? "bg-mint/10 text-mint border border-mint/20"
                        : "bg-neutral-700 text-neutral-400"
                    }`}
                  >
                    {sub.active ? "Active" : "Inactive"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
