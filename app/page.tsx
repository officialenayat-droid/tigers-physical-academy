import Hero from "@/components/home/Hero";
import BatchAnnouncement from "@/components/home/BatchAnnouncement";
import Founder from "@/components/home/Founder";
import MissionBand from "@/components/home/MissionBand";
import Disciplines from "@/components/home/Disciplines";
import MountainTeaser from "@/components/home/MountainTeaser";
import PressTicker from "@/components/PressTicker";
import GearPreview from "@/components/home/GearPreview";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BatchAnnouncement />
      <PressTicker />
      <Founder />
      <MissionBand />
      <Disciplines />
      <MountainTeaser />
      <GearPreview />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
