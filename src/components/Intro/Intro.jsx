import Image from "next/image";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/palomatil/",
  },
  {
    name: "GitHub",
    icon: "github",
    href: "https://github.com/palomatill",
  },
];

export default function Intro() {
  return (
    <section className="home-intro" aria-labelledby="intro-title">
      {/* Simple icon with my initials instead of a photo */}
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-500 text-xl font-bold text-white shadow-md">
        PC
      </div>

      <h1 id="intro-title">
        Software engineering student at Ensign College
      </h1>

      <p className="home-bio">
        Hi, I&apos;m Paloma Carvalho. I&apos;m learning how to build websites and
        apps, and this portfolio is one of my first coding projects. I&apos;m
        from Brazil and I live in Utah.
      </p>

      <nav className="home-socials" aria-label="Social media">
        {socialLinks.map((social) => (
          <a
            key={social.icon}
            href={social.href}
            aria-label={social.name}
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={`/portfolio/about/${social.icon}-light.svg`}
              alt=""
              width={20}
              height={20}
              className="dark:hidden"
            />

            <Image
              src={`/portfolio/about/${social.icon}-dark.svg`}
              alt=""
              width={20}
              height={20}
              className="hidden dark:block"
            />
          </a>
        ))}
      </nav>
    </section>
  );
}
