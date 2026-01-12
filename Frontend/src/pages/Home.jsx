import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Companies from "@/components/Companies";
import FeaturedCourses from "@/components/FeaturedCourses";
import Fotter from "@/components/Fotter";
import About from "@/components/About";
import CourseReviews from "@/components/CourseReviews";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Companies />
      <FeaturedCourses />
      <About />
      <CourseReviews />
      <Fotter />
    </div>
  );
};

export default Home;
