import React from "react";
import FeaturedCard from "../components/FeaturedCard.jsx";
import { posts } from "../data/posts.jsx";

export default function Home() {
  const featuredPosts = posts.filter((post) => post.featured);

  return (
    <>
      <div className="flex flex-col gap-10">
        {featuredPosts.map((post) => (
          <FeaturedCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}
