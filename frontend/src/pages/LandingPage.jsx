// src/pages/LandingPage.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { LogIn, UserPlus, Play, ChevronLeft, ChevronRight } from "lucide-react";

import screenshot1 from "../assets/admin-dash.jpg";
import screenshot2 from "../assets/notes.jpg";
import screenshot3 from "../assets/todo.jpg";
import screenshot4 from "../assets/orgs.jpg";
import screenshot5 from "../assets/join.jpg";

export default function LandingPage() {
  const [showPreview, setShowPreview] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const screenshots = [screenshot1, screenshot2, screenshot3, screenshot4, screenshot5];

  // Auto-slide effect
  useEffect(() => {
    if (!showPreview) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % screenshots.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [showPreview, screenshots.length]);

  const goPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const goNext = () => {
    setCurrentSlide((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-200 via-green-100 to-white">
      {/* Header */}
      <header className="w-full px-8 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-green-800">Notes & Todos</h1>
        <div className="space-x-2">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 border-2 border-green-600 hover:text-green-700 hover:bg-transparent bg-green-600 text-white px-5 py-2 rounded-2xl font-bold transition"
          >
            <LogIn size={18} /> Login
          </Link>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white px-5 py-2 rounded-2xl font-bold transition"
          >
            <UserPlus size={18} /> Signup
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center py-4 px-6">
        <h2 className="text-5xl font-extrabold text-green-900 mb-6">
          Manage Notes & Todos Seamlessly
        </h2>
        <p className="text-lg italic text-green-700 max-w-2xl mx-auto mb-8">
          A collaborative platform for organizations to share notes, manage tasks, 
          and boost productivity with role-based access control.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white px-8 py-3 rounded-2xl font-bold transition text-lg"
          >
            Get Started
          </Link>
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="inline-flex items-center gap-2 border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white px-8 py-3 rounded-2xl font-bold transition text-lg"
          >
            <Play size={18} /> Preview Platform
          </button>
        </div>
      </section>

      {/* Preview Slideshow or Fallback Content */}
      <section className="relative max-w-5xl mx-auto mb-8 px-6 py-4 flex-grow flex items-center">
        {showPreview ? (
          <>
            {/* Left Arrow outside card */}
            <button
              onClick={goPrev}
              className="absolute left-0 z-10 bg-green-600 text-white p-3 rounded-full shadow-md hover:bg-green-700 -translate-x-16"
            >
              <ChevronLeft size={28} />
            </button>

            <div className="relative w-full overflow-hidden rounded-2xl shadow-lg">
              <div
                className="flex transition-transform duration-700"
                style={{
                  transform: `translateX(-${currentSlide * 100}%)`,
                }}
              >
                {screenshots.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Screenshot ${idx + 1}`}
                    className="w-full flex-shrink-0 rounded-2xl"
                  />
                ))}
              </div>

              {/* Slide indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {screenshots.map((_, idx) => (
                  <button
                    key={idx}
                    className={`w-3 h-3 rounded-full ${
                      idx === currentSlide ? "bg-green-600" : "bg-green-300"
                    }`}
                    onClick={() => setCurrentSlide(idx)}
                  ></button>
                ))}
              </div>
            </div>

            {/* Right Arrow outside card */}
            <button
              onClick={goNext}
              className="absolute right-0 z-10 bg-green-600 text-white p-3 rounded-full shadow-md hover:bg-green-700 translate-x-16"
            >
              <ChevronRight size={28} />
            </button>
          </>
        ) : (
          <div className="text-center mt-6 w-full">
            <h3 className="text-2xl font-bold text-green-800 mb-4">Why Choose Us?</h3>
            <p className="text-green-700 max-w-3xl mx-auto">
              Our platform is designed to make collaboration effortless. Whether you're an admin
              managing multiple organizations or a member contributing to tasks and notes,
              everything is centralized, secure, and accessible in real-time.
            </p>
          </div>
        )}
      </section>

      {/* Footer (stays at bottom) */}
      <footer className="bg-green-800 text-green-100 text-sm text-center py-3 mt-auto">
        <p>© {new Date().getFullYear()} Notes & Todos. All rights reserved.</p>
      </footer>
    </div>
  );
}
