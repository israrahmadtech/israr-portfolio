import React from "react";
import AboutHero from "../../components/AboutHero/AboutHero";
import { JourneySection } from "../../components/JourneySection/JourneySection";
import { SkillsSectionV2 } from "../../components/SkillsSection/SkillsSectionV2";
import AchievmentsSection from "../../components/AchievmentsSection/AchievmentsSection";
import CallToAction from "../../components/CTA/CTA";
import StrengthsSection from "@/app/components/StrengthsSection/StrengthsSection";

function About() {
  return (
    <div id="about">
      <AboutHero/>
      <div className="container">
        <JourneySection/>
      </div>
      <div className="container 2xl:py-10">
        <SkillsSectionV2/>
      </div>
      <div className="container 2xl:py-10">
        <AchievmentsSection/>
      </div>
      <div className="container 2xl:py-10">
        <StrengthsSection/>
      </div>
      <CallToAction largeText />
    </div>
  );
}

export default About;
