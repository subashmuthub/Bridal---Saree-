import { StoreProvider } from "@/context/StoreContext";
import HeroSection from "@/components/HeroSection";
import SixMoodsSection from "@/components/SixMoodsSection";
import TryTheLookSection from "@/components/TryTheLookSection";
import PickASilkSection from "@/components/PickASilkSection";
import TheRackSection from "@/components/TheRackSection";
import MuseFilmSection from "@/components/MuseFilmSection";
import MuseReelsSection from "@/components/MuseReelsSection";
import BridalSection from "@/components/BridalSection";
import Footer from "@/components/Footer";
import DrawersAndModals from "@/components/DrawersAndModals";

export default function Home() {
  return (
    <StoreProvider>
      <main className="min-h-screen w-full bg-white">
        <HeroSection />
        <SixMoodsSection />
        <TryTheLookSection />
        <PickASilkSection />
        <TheRackSection />
        <MuseFilmSection />
        <MuseReelsSection />
        <BridalSection />
        <Footer />
        <DrawersAndModals />
      </main>
    </StoreProvider>
  );
}
