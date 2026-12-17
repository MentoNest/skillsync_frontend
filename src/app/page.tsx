import LearningResources from "@/components/landing/LearningResources";
import PlatformStats from "@/components/landing/PlatformStats";
import Testimonials from "@/components/landing/Testimonials";
import WhyChooseUs from "@/components/landing/WhyChooseUs";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <WhyChooseUs />
      <LearningResources />
      <PlatformStats />
      <Testimonials />
    </main>
  );
}
