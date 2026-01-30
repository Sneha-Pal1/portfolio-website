"use client";

import React, { useState } from "react";
import Navbar from "../../src/sections/Navbar";
import Footer from "../../src/sections/Footer";
import NewsletterEntry from "../../src/components/NewsletterEntry";
import { myNewsletters } from "../../src/constants";
import { motion, useMotionValue, useSpring } from "motion/react";

const Newsletters = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });
  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };
  const [preview, setPreview] = useState(null);

  return (
    <>
      <Navbar />
      <div className="container mx-auto max-w-7xl min-h-screen">
        <section
          onMouseMove={handleMouseMove}
          className="relative c-space pb-24 pt-24"
        >
          <div className="mb-12">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Weekly Newsletters
            </h2>
            <p className="text-xl text-sand/80 max-w-3xl">
              Stay updated with my weekly insights on technology, AI,
              development practices, and industry trends. Fresh perspectives
              delivered every week.
            </p>
          </div>
          <div className="bg-gradient-to-r from-lavender/30 via-fuchsia/30 to-lavender/30 mt-12 h-[2px] w-full rounded-full" />
          {myNewsletters.map((newsletter) => (
            <NewsletterEntry
              key={newsletter.id}
              {...newsletter}
              setPreview={setPreview}
            />
          ))}
          {preview && (
            <motion.img
              className="fixed top-0 left-0 z-50 object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80"
              src={preview}
              style={{ x: springX, y: springY }}
            />
          )}
        </section>
        <Footer />
      </div>
    </>
  );
};

export default Newsletters;
