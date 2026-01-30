"use client";

import BlogPostPage from "../../../src/sections/BlogPostPage";
import { useParams } from "next/navigation";

export default function BlogPost() {
  const params = useParams();
  return <BlogPostPage id={params.id} />;
}
