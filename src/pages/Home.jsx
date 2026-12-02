import React from "react";
import HomeHero from "../components/HomeHero.jsx";
import HomeFeaturedSection from "../components/HomeFeaturedSection.jsx";
import { posts } from "../data/posts.jsx";
import HomeCategoriesSection from "../components/HomeCategoriesSection.jsx";
import HomeLatestSection from "../components/HomaLatestSection.jsx";
import NewsletterSection from "../components/NewsletterSection.jsx";
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeFeaturedSection />
      <HomeCategoriesSection />
      <HomeLatestSection />
      <NewsletterSection />
    </>
  );
}
