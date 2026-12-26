import { Hero } from "@/components/home/Hero";
import { CategoryCircles } from "@/components/home/CategoryCircles";
import { Bestsellers } from "@/components/home/Bestsellers";
import { SpecialStrip } from "@/components/home/SpecialStrip";
import { FamilyFeast } from "@/components/home/FamilyFeast";
import { WhyKCC } from "@/components/home/WhyKCC";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { InstagramCarousel } from "@/components/home/InstagramCarousel";

export default function HomePage() {
  return (
    <main>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Shop by category */}
      <CategoryCircles />

      {/* 3. Bestsellers */}
      <Bestsellers />

      {/* 4. Red special strip */}
      <SpecialStrip />

      {/* 5. Family feast (green block) */}
      <FamilyFeast />

      {/* 6. Why KCC */}
      <WhyKCC />

      {/* 7. Reviews — hidden until real reviews exist */}
      <ReviewsSection />

      {/* 8. Instagram carousel */}
      <InstagramCarousel />
    </main>
  );
}
