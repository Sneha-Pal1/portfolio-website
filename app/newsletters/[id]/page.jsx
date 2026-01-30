"use client";

import { useParams } from "next/navigation";
import Navbar from "../../../src/sections/Navbar";
import Footer from "../../../src/sections/Footer";
import { myNewsletters } from "../../../src/constants";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function NewsletterPost() {
  const params = useParams();
  const router = useRouter();
  const newsletter = myNewsletters.find((n) => n.id.toString() === params.id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!newsletter) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold mb-4">Newsletter Not Found</h1>
        <button
          onClick={() => router.push("/newsletters")}
          className="px-6 py-3 bg-gradient-to-r from-lavender to-fuchsia rounded-lg hover:from-fuchsia hover:to-lavender transition-colors"
        >
          Back to Newsletters
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black">
      <Navbar />

      <div className="container mx-auto px-6 py-24 max-w-4xl text-white">
        <button
          onClick={() => router.push("/newsletters")}
          className="mb-8 flex items-center gap-2 text-lavender hover:text-fuchsia transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Newsletters
        </button>

        <div className="mb-6">
          <span className="text-sm text-lavender font-semibold tracking-wide">
            {newsletter.date} • Newsletter #{newsletter.id}
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-lavender to-fuchsia">
          {newsletter.title}
        </h1>

        <div className="flex flex-wrap gap-3 mb-8">
          {newsletter.tags?.map((tag) => (
            <span
              key={tag.id}
              className="px-4 py-2 text-sm font-medium rounded-full bg-lavender/10 text-lavender border border-lavender/20"
            >
              {tag.name}
            </span>
          ))}
        </div>

        {newsletter.image && (
          <img
            src={newsletter.image}
            alt={newsletter.title}
            className="w-full h-96 object-cover rounded-xl mb-8 shadow-2xl"
          />
        )}

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-xl text-neutral-300 leading-relaxed mb-6">
            {newsletter.description}
          </p>

          <div className="my-8 p-6 bg-gradient-to-r from-lavender/5 to-fuchsia/5 border border-lavender/20 rounded-xl">
            <p className="text-neutral-400 italic">
              This is a placeholder for your weekly newsletter content. You can
              add your full newsletter content here with rich formatting,
              images, code snippets, and more.
            </p>
          </div>

          <h2 className="text-2xl font-bold mt-8 mb-4 text-white">
            Key Highlights
          </h2>
          <ul className="space-y-3 text-neutral-300">
            <li>Add your key points and insights here</li>
            <li>Share interesting findings and resources</li>
            <li>Include actionable takeaways for readers</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4 text-white">
            What's Next
          </h2>
          <p className="text-neutral-300 leading-relaxed">
            Stay tuned for next week's newsletter where we'll dive deeper into
            related topics and explore new trends in technology.
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800">
          <button
            onClick={() => router.push("/newsletters")}
            className="px-6 py-3 bg-gradient-to-r from-lavender to-fuchsia hover:from-fuchsia hover:to-lavender text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-lavender/20"
          >
            View All Newsletters
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
