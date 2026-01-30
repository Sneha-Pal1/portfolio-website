"use client";

import React from "react";
import Link from "next/link";

const NewsletterEntry = ({
  id,
  title,
  description,
  subDescription,
  href,
  image,
  tags,
  date,
  setPreview,
}) => {
  return (
    <>
      <div
        className="flex-wrap items-center justify-between py-10 space-y-8 sm:flex sm:space-y-0 group"
        onMouseEnter={() => setPreview(image)}
        onMouseLeave={() => setPreview(null)}
      >
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-sm text-lavender font-semibold tracking-wide">
              {date}
            </span>
            <div className="h-1 w-1 rounded-full bg-lavender"></div>
            <span className="text-sm text-neutral-400">Newsletter #{id}</span>
          </div>
          <p className="text-2xl md:text-3xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-lavender group-hover:to-fuchsia transition-all duration-300">
            {title}
          </p>
          <p className="text-neutral-400 max-w-2xl mb-3">{description}</p>
          <div className="flex flex-wrap gap-3 mt-4">
            {tags?.map((tag) => (
              <span
                key={tag.id}
                className="px-3 py-1 text-xs font-medium rounded-full bg-lavender/10 text-lavender border border-lavender/20"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>
        <Link
          href={`/newsletters/${id}`}
          className="flex items-center gap-2 px-6 py-3 cursor-pointer bg-lavender/90 hover:bg-lavender text-primary rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-lavender/20"
        >
          Read Newsletter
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
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </div>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
    </>
  );
};

export default NewsletterEntry;
