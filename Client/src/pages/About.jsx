import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";
import Newsletter from "../components/Newsletter";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t border-gray-300">
        <Title text1={`ABOUT`} text2={`US`} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          src={assets.about_img}
          alt=""
          className="w-full md:max-w-[450px]"
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Astro Silo Clothing embodies modern luxury with a touch of timeless
            elegance. Crafted from the finest fabrics, each piece celebrates
            sophistication, comfort, and detail. Designed for individuals who
            value style beyond trends, Astro Silo offers clothing that elevates
            every moment, blending effortless refinement with a captivating
            allure that defines true elegance.
          </p>
          <p>
            Astro Silo Clothing offers more than fashion—it’s an invitation to
            experience true luxury. Every piece is crafted from premium fabrics
            with meticulous attention to detail, ensuring unmatched comfort and
            timeless elegance. Designed to elevate your style effortlessly,
            Astro Silo is where sophistication meets everyday wear, making you
            look and feel extraordinary.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            At Astro Silo Clothing, our mission is to redefine modern luxury by
            creating timeless pieces that blend elegance, comfort, and
            sophistication. We are committed to using only the finest fabrics
            and craftsmanship, ensuring every garment is more than clothing—it’s
            an expression of confidence, individuality, and refined living.
          </p>
        </div>
      </div>

      <div className="text-xl py-4">
        <Title text1={`WHY`} text2={`CHOOSE US`} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className="text-gray-600">
            Assurance at Astro Silo means uncompromised quality, premium
            fabrics, and timeless designs—crafted to give you confidence,
            elegance, and lasting satisfaction.
          </p>
        </div>

        <div className="border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience</b>
          <p className="text-gray-600">
            Convenience with Astro Silo means effortless shopping, seamless
            service, and versatile luxury clothing designed to fit beautifully
            into your lifestyle.
          </p>
        </div>

        <div className="border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Expectional Customer Service</b>
          <p className="text-gray-600">
            At Astro Silo we personalized support, attentive care, and a
            commitment to ensuring your experience is as luxurious as our
            clothing.
          </p>
        </div>
      </div>
      <Newsletter />
    </div>
  );
};

export default About;
