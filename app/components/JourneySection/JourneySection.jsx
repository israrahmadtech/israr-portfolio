import React from "react";
import JourneyGsapAnimations from "./JourneyGsapAnimations";

export function JourneySection() {
  const data = [
    {
      title: "2023",
      content:
        "Started web development journey after matric. Built solid fundamentals in HTML5, CSS3, and core JavaScript logic.",
    },
    {
      title: "2024",
      content:
        "Enrolled in SMIT Peshawar (Saylani Mass IT Training) for the 17-Month Web & Mobile App Development Course under Sir Muhammad Osama.",
    },
    {
      title: "2025",
      content:
        "Mastered JavaScript (ES6+), TypeScript, React.js, Next.js, Tailwind CSS, Redux Toolkit, and Supabase through real-world applications.",
    },
    {
      title: "2026",
      content:
        "Graduated from SMIT Peshawar as a Certified Web Developer after completing the 17-Month intensive training program.",
    },
    {
      title: "2026",
      content:
        "Senior Frontend Developer at Apptex Software Solutions (Peshawar, Pakistan). Delivering production SaaS web applications, admin dashboards (CetCars, Penitans, Local Caregiver), GSAP scroll animations, and Supabase integrations.",
    },
  ];

  return (
    <div className="relative w-full">
      <JourneyGsapAnimations data={data} />
    </div>
  );
}
