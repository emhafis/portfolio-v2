import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { About } from "@/components/sections/About";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { MyCreativeUniverse } from "@/components/sections/MyCreativeUniverse";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <About />
        <FeaturedProjects />
        <MyCreativeUniverse />
      </main>

      <Footer />
    </>
  );
}