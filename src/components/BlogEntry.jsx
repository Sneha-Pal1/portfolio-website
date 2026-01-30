import React from "react";
import Link from "next/link";

const BlogEntry = ({
  id,
  title,
  description,
  subDescription,
  href,
  image,
  tags,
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
          <p className="text-2xl md:text-3xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-aqua group-hover:to-mint transition-all duration-300">
            {title}
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            {tags.map((tag) => (
              <span
                key={tag.id}
                className="px-3 py-1 text-xs font-medium rounded-full bg-aqua/10 text-aqua border border-aqua/20"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>
        <Link
          href={`/blogs/${id}`}
          className="flex items-center gap-2 px-6 py-3 cursor-pointer bg-aqua/90 hover:bg-aqua text-primary rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-aqua/20"
        >
          Read More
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

export default BlogEntry;
