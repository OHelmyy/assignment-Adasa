import React from "react";
import HomeHero from "../components/HomeHero.jsx";
import HomeFeaturedSection from "../components/HomeFeaturedSection.jsx";
import { posts } from "../data/posts.jsx";
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeFeaturedSection />
    </>
  );
}
