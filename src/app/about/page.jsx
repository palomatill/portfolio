import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutContactLinks from "@/components/About/AboutContactLinks";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Portfolio - About",
  description: "The about page of my portfolio.",
};

const biographyParagraphs = [
  "I'm Paloma Carvalho, a software engineering student at Ensign College. I grew up in Brazil, so Portuguese is my first language.",
  "Before I started coding, I worked as a social media manager for an English school. Now I'm learning how to build the websites and apps myself.",
  "I started with HTML and CSS, and this semester I learned React with Next.js and Tailwind. This portfolio was built with my team in CS 220.",
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A] xl:ring-1 xl:ring-inset xl:ring-[#F4F4F5] dark:xl:ring-transparent">
        <div className="px-4 xl:px-24 xl:[&>header]:py-[18px]">
          <Navbar active="About" />
        </div>

        <main className="flex-1 px-4 pb-16 xl:px-36 xl:pb-16 xl:pt-6">
          <div className="grid grid-cols-1 gap-y-6 pt-6 xl:grid-cols-[464px_464px] xl:grid-rows-[452px_348px] xl:gap-x-16 xl:gap-y-6 xl:pt-0 dark:xl:grid-rows-[474px_326px] dark:xl:gap-x-6">
            {/* Simple icon with my initials instead of a photo */}
            <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-teal-500 text-7xl font-bold text-white xl:col-start-2 xl:row-start-1 xl:h-[452px]">
              PC
            </div>

            <section
              aria-labelledby="about-heading"
              className="flex flex-col gap-6 xl:col-start-1 xl:row-span-2 xl:row-start-1"
            >
              <h1
                id="about-heading"
                className="text-[32px] font-bold leading-10 tracking-[-0.0032px] text-[#272729] dark:text-[#F4F4F5] xl:text-5xl xl:leading-[56px] xl:tracking-[-0.008px]"
              >
                I&apos;m Paloma. I live in Utah, where I&apos;m learning to build for the web.
              </h1>

              {biographyParagraphs.map((paragraph, index) => (
                <p
                  key={`biography-${index + 1}`}
                  className="text-base leading-7 text-[#52525B] dark:text-[#A1A1AA]"
                >
                  {paragraph}
                </p>
              ))}
            </section>

            <div className="xl:col-start-2 xl:row-start-2">
              <AboutContactLinks />
            </div>
          </div>
        </main>

        {/* Shared footer (Caio) */}
        <Footer />
      </div>
    </div>
  );
}
