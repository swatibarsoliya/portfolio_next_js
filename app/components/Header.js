"use client";
import { useEffect } from "react";

export default function Header() {
  useEffect(() => {
    const mobileMenuButton = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");
    const header = document.querySelector("header");

    const toggleMenu = () => {
      mobileMenu.classList.toggle("hidden");
      mobileMenuButton.innerHTML = mobileMenu.classList.contains("hidden")
        ? '<i class="ri-menu-line ri-lg"></i>'
        : '<i class="ri-close-line ri-lg"></i>';
    };

    const closeMenu = () => {
      mobileMenu.classList.add("hidden");
      mobileMenuButton.innerHTML = '<i class="ri-menu-line ri-lg"></i>';
    };

    mobileMenuButton.addEventListener("click", toggleMenu);
    mobileMenu.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", closeMenu)
    );

    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add("py-2", "shadow-md");
      } else {
        header.classList.remove("py-2", "shadow-md");
      }
    };

    window.addEventListener("scroll", handleScroll);

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: "smooth",
          });
        }
      });
    });

    return () => {
      mobileMenuButton.removeEventListener("click", toggleMenu);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-40 transition-all duration-300">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-['Pacifico'] text-primary">Swati Barsoliya</a>

        <nav className="hidden md:flex space-x-8">
          <a href="#about" className="text-gray-700 hover:text-primary transition-colors">About</a>
          <a href="#portfolio" className="text-gray-700 hover:text-primary transition-colors">Portfolio</a>
          <a href="#experience" className="text-gray-700 hover:text-primary transition-colors">Experience</a>
          <a href="#skills" className="text-gray-700 hover:text-primary transition-colors">Skills</a>
          <a href="#contact" className="text-gray-700 hover:text-primary transition-colors">Contact</a>
        </nav>

        <div className="hidden md:flex space-x-4">
          <a href="https://www.linkedin.com/in/swati-barsoliya/" target="_blank" className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-primary transition-colors">
            <i className="ri-linkedin-line ri-lg"></i>
          </a>
          <a href="https://github.com/swatibarsoliya" target="_blank" className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-primary transition-colors">
            <i className="ri-github-line ri-lg"></i>
          </a>
        </div>

        <button id="mobile-menu-button" className="md:hidden w-10 h-10 flex items-center justify-center">
          <i className="ri-menu-line ri-lg"></i>
        </button>
      </div>

      <div id="mobile-menu" className="hidden md:hidden bg-white shadow-lg absolute w-full">
        <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
          <a href="#about" className="text-gray-700 hover:text-primary transition-colors py-2">About</a>
          <a href="#portfolio" className="text-gray-700 hover:text-primary transition-colors py-2">Portfolio</a>
          <a href="#experience" className="text-gray-700 hover:text-primary transition-colors py-2">Experience</a>
          <a href="#skills" className="text-gray-700 hover:text-primary transition-colors py-2">Skills</a>
          <a href="#contact" className="text-gray-700 hover:text-primary transition-colors py-2">Contact</a>

          <div className="flex space-x-4 py-2">
            <a href="https://www.linkedin.com/in/swati-barsoliya/" target="_blank" className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-primary transition-colors">
              <i className="ri-linkedin-line ri-lg"></i>
            </a>
            <a href="https://github.com/swatibarsoliya" target="_blank" className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-primary transition-colors">
              <i className="ri-github-line ri-lg"></i>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
