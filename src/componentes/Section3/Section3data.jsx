import React, { useEffect } from "react";
import "./ScrollAnimation.css";

const Section3data = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    document
      .querySelectorAll(".scroll-animation, .scroll-left, .scroll-right, .scroll-zoom")
      .forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex">

      {/* LEFT SECTION — TOP ALIGNED (Education) */}
      <div className="w-1/2 flex flex-col justify-start px-5">
        <h1 className="py-5 text-6xl font-bold scroll-zoom">Education</h1>

        <h1 className="m-2 font-bold text-2xl scroll-left">Bachelor of Computer Application (BCA)</h1>
        <p className="m-2 scroll-left">
          Dev Bhoomi Uttarakhand University, Dehradun, Uttarakhand — CGPA: 8.5/10
        </p>

        <h1 className="m-2 font-bold text-2xl scroll-left">Class 12 (UP Board)</h1>
        <p className="m-2 scroll-left">
          BKSVM Inter College, Bijnor, Uttar Pradesh — Percentage: 67%
        </p>

        <h1 className="m-2 font-bold text-2xl scroll-left">Class 10 (UP Board)</h1>
        <p className="m-2 scroll-left">
          BKSVM Inter College, Bijnor, Uttar Pradesh — Percentage: 76%
        </p>
      </div>

      {/* CENTER VERTICAL LINE */}
      <div className="h-full flex justify-center items-center px-6 scroll-animation">
        <div className="border-l-4 border-black h-4/5"></div>
      </div>

      {/* RIGHT SECTION — BOTTOM ALIGNED (Certification) */}
      <div className="w-1/2 flex flex-col justify-end pb-10 px-5">
        <h1 className="font-bold text-5xl mb-6 scroll-zoom">Certification</h1>

        <div className="font-semibold scroll-right">
          <p className="py-2">Oracle Certified Foundations Associate — Oracle University</p>
          <p className="py-2">Oracle Java Foundations — LinkedIn Learning</p>
          <p className="py-2">Introduction to Artificial Intelligence — Infosys Springboard</p>
          <p className="py-2">Software Engineering Job Simulation — JP Morgan Chase & Co.</p>
        </div>
      </div>

    </div>
  );
};

export default Section3data;
