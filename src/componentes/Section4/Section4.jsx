import React, { useEffect } from 'react';
import './ScrollAnimation.css';

const Section4 = () => {

  useEffect(() => {
    const elements = document.querySelectorAll('.scroll-animate');

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach(el => observer.observe(el));
  }, []);

  return (
    <div className='h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex'>

      {/* LEFT SECTION — TOP ALIGNED */}
      <div className='w-1/2 flex flex-col justify-start'>

        <h1 className='text-6xl font-bold py-5 px-4 scroll-animate'>Projects</h1>

        <h1 className='px-5 font-bold text-2xl scroll-animate'>
          Smart Waste Management System — Full Stack Developer
        </h1>

        <p className='px-5 scroll-animate'>
          Personal Project — Dehradun, Uttarakhand
        </p>

        <p className='px-5 scroll-animate'>
          Built full-stack donation-based waste management system <br />
          using HTML, CSS, JS, Flask and SQLite.
        </p>

        <h1 className='px-5 font-bold text-2xl mt-6 scroll-animate'>
          Health-Sphere: Telemedicine Platform — Full Stack Developer
        </h1>

        <p className='px-5 scroll-animate'>
          Personal Project — Dehradun, Uttarakhand
        </p>

        <p className='px-5 scroll-animate'>
          Integrated AI symptom checker using OpenAI API, improving <br />
          diagnostic accuracy by 15%.
        </p>

      </div>

      {/* CENTER VERTICAL LINE */}
      <div className='h-full flex justify-center items-center px-6 scroll-animate'>
        <div className='border-l-4 border-black h-5/6'></div>
      </div>

      {/* RIGHT SECTION — BOTTOM ALIGNED */}
      <div className='w-1/2 flex flex-col justify-end pb-10'>

        <h1 className='font-bold text-6xl px-10 scroll-animate'>
          Technical Skills
        </h1>

        <div className='px-10 mt-5 scroll-animate'>
          <p>
            <b>Programming:</b> Java, Python, JavaScript, HTML, CSS, SQL <br />
            <b>Frameworks & Tools:</b> Spring Boot, Node.js, React, MongoDB, REST APIs, Git, Agile <br />
            <b>Databases:</b> MySQL, MongoDB <br />
            <b>AI & Automation:</b> OpenAI API, Prompt Engineering, Automation Scripts <br />
            <b>Productivity:</b> MS Excel (Advanced), Google Sheets, Project Management Tools
          </p>
        </div>

      </div>
    </div>
  );
};

export default Section4;
