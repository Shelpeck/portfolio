import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";
import Education from "@/components/Education/Education";
import Experience from "@/components/Experience/Experience";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import ProfileCard from "@/components/ProfileCard/ProfileCard";
import TechnicalStack from "@/components/TechnicalStack/TechnicalStack";

export default function Home() {
  return (
    <div id="top" className="relative flex flex-1 flex-col">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="page-backdrop absolute inset-0" />
        <div className="page-grid absolute inset-0" />
      </div>

      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-24 pb-16 md:px-8 md:pt-28">
        <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-12">
          <aside className="sidebar-scroll lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:rounded-[1.25rem]">
            <ProfileCard />
          </aside>

          <div className="flex min-w-0 flex-col gap-20">
            <About />
            <TechnicalStack />
            <Experience />
            <Education />
            <Contact />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
