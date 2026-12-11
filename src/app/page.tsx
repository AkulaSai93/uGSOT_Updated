import { BestOfBoth } from "@/components/sections/BestOfBoth";
import { CampusFestivals } from "@/components/sections/CampusFestivals";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { CampusFilm } from "@/components/sections/CampusFilm";
import { AlumniCompanies } from "@/components/sections/AlumniCompanies";
import { MongoPartner } from "@/components/sections/MongoPartner";
import { Specializations } from "@/components/sections/Specializations";
import { Mentors } from "@/components/sections/Mentors";
import { Pathways } from "@/components/sections/Pathways";
import { Curriculum } from "@/components/sections/Curriculum";
import { LmsShowcase } from "@/components/sections/LmsShowcase";
import { ICPC } from "@/components/sections/ICPC";
import { Legacy } from "@/components/sections/Legacy";
import { Campuses } from "@/components/sections/Campuses";
import { StatesMap } from "@/components/sections/StatesMap";
import { Admission } from "@/components/sections/Admission";
import { Leaders } from "@/components/sections/Leaders";
import { Team } from "@/components/sections/Team";
import { Achievements } from "@/components/sections/Achievements";
import { Scholarships } from "@/components/sections/Scholarships";
import { Spotlight } from "@/components/sections/Spotlight";
import { News } from "@/components/sections/News";
import { BrochureBook } from "@/components/sections/BrochureBook";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faqs } from "@/components/sections/Faqs";

export default function Home() {
  return (
    <>
      <Navbar links={false} />
      {/* the page sits above the footer and slides up off it; every section
          is on the same flat near-black (#000000, the dark tokens) */}
      {/* phones: section headings only; descriptions under them (marked
          data-intro) are hidden on the home page below md */}
      <main className="theme-dark relative z-10 flex-1 bg-canvas max-md:[&_[data-intro]]:hidden">
        <div className="relative bg-[#000000] text-white">
          <Hero />
          <CampusFilm />
          <AlumniCompanies />
          <MongoPartner />
          <BestOfBoth />
          <Specializations />
          <Mentors />
          <Team />
          <Achievements />
          <Pathways />
          <Curriculum />
          <LmsShowcase />
          <ICPC />
          <Legacy />
          <Campuses />
          <StatesMap />
          <Admission />
          <Leaders />
        </div>
        <Scholarships />
        <CampusFestivals />
        <Spotlight />
        <News />
        <BrochureBook />
        <Testimonials />
        <Faqs />
      </main>
      <Footer />
    </>
  );
}
