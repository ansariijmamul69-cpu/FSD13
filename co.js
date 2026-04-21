import React from "react";

export default function GymFreakWebsite() {
  return (
    <div className="bg-black text-white font-sans">

      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Build Your Dream Physique 💪
        </h1>
        <p className="text-gray-400 max-w-xl mb-6">
          Science-based training programs designed to maximize muscle growth and fat loss.
        </p>
        <button className="bg-blue-500 px-8 py-3 rounded-xl text-lg">
          View Programs
        </button>
      </section>

      {/* PROGRAMS */}
      <section className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Training Programs
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {title: "Muscle Gain Program", price: "₹999"},
            {title: "Fat Loss Program", price: "₹799"},
            {title: "Beginner Workout Plan", price: "₹499"},
          ].map((program) => (
            <div key={program.title} className="bg-gray-900 p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold mb-2">{program.title}</h3>
              <p className="text-gray-400 mb-4">High-performance training plan</p>
              <p className="text-2xl font-bold mb-4">{program.price}</p>
              <button className="bg-blue-500 px-6 py-2 rounded-lg">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* TRANSFORMATIONS */}
      <section className="py-20 text-center px-6">
        <h2 className="text-3xl font-bold mb-10">
          Real Transformations 🔥
        </h2>
        <p className="max-w-xl mx-auto text-gray-400">
          Thousands of people have transformed their bodies using our programs.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[1,2,3].map((i)=>(
            <div key={i} className="bg-gray-800 h-52 rounded-xl"></div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          About Me
        </h2>
        <p className="max-w-2xl mx-auto text-gray-400">
          I help people build muscle, lose fat, and become the strongest version of themselves 
          using proven training methods and nutrition strategies.
        </p>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Start Your Fitness Journey Today 🚀
        </h2>
        <button className="bg-blue-500 px-8 py-3 rounded-xl text-lg">
          Get Started
        </button>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-500">
        © 2026 Gym Freak | All Rights Reserved
      </footer>

    </div>
  );
}