import React, { useEffect } from 'react';
import './ScrollAnimation.css';

const Section5 = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    });

    document
      .querySelectorAll('.scroll-animate')
      .forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-screen w-full">

      {/* Contact Header */}
      <h1 className="flex items-center justify-center text-7xl font-bold scroll-animate">
        Contact
      </h1>

      {/* Contact Info Box */}
      <div className="h-50 w-100 py-2 px-5 mt-15 text-sm shadow-2xl ml-120 object-cover scroll-animate">
        <b>Email:</b><p className="mb-2">pankajsaini9639a@gmail.com</p>
        <b>Mobile No.:</b><p className="mb-2">91+ 9639668719</p>
        <b>Github:</b><p className="mb-2">https://github.com/Sainipankajp</p>
        <b>Address:</b><p>Bijnor, Uttar Pradesh</p>
      </div>

      {/* Thank You */}
      <div>
        <h1 className="flex items-center justify-center h-14 border-l-4 border-amber-200 text-9xl font-bold mt-30 scroll-animate">
          Thank You...
        </h1>
      </div>

    </div>
  );
};

export default Section5;
