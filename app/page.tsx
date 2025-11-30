
import Destinations from "@/app/users/countries/page";
import CoursesSection from "@/app/users/courses/page";
import ImagesSliderDemo from "@/app/users/heroslider/page";
import InfiniteMovingCardsDemo from "@/app/users/testonomials/page";
import UniversitiesPage from "@/app/users/universities/page";

export default function Home() {
  return (
    <main>
      <ImagesSliderDemo  />
      <CoursesSection />
      <Destinations />
      <UniversitiesPage />
      <InfiniteMovingCardsDemo />
    </main>

  );
}

