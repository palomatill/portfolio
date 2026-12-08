import Image from "next/image";

const socialLinks = [
  {
    label: "Follow me on Github",
    href: "https://github.com/palomatill",
    icon: "github",
  },
  {
    label: "Follow me on LinkedIn",
    href: "https://www.linkedin.com/in/palomatil/",
    icon: "linkedin",
  },
];

const iconPaths = {
  x: {
    light: "/portfolio/about/x-light.svg",
    dark: "/portfolio/about/x-dark.svg",
  },
  github: {
    light: "/portfolio/about/github-light.svg",
    dark: "/portfolio/about/github-dark.svg",
  },
  linkedin: {
    light: "/portfolio/about/linkedin-light.svg",
    dark: "/portfolio/about/linkedin-dark.svg",
  },
  mail: {
    light: "/portfolio/about/mail-light.svg",
    dark: "/portfolio/about/mail-dark.svg",
  },
};

const linkClassName =
  "inline-flex items-center gap-1 py-2 text-base leading-7 text-[#272729] transition-colors hover:text-[#14B8A6] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-[#D4D4D8] dark:hover:text-[#2DD4BF] dark:focus-visible:ring-[#2DD4BF] dark:focus-visible:ring-offset-[#17171A]";

export default function AboutContactLinks() {
  return (
    <div className="flex flex-col items-start">
      <nav aria-label="Social media" className="flex flex-col items-start gap-2 p-1">
        {socialLinks.map((link) => (
          <a
            key={link.icon}
            href={link.href}
            aria-label={link.label}
            target="_blank"
            rel="noreferrer"
            className={linkClassName}
          >
            <span aria-hidden="true" className="relative h-6 w-6 shrink-0">
              <Image src={iconPaths[link.icon].light} alt="" width={24} height={24} className="block dark:hidden" />
              <Image src={iconPaths[link.icon].dark} alt="" width={24} height={24} className="hidden dark:block" />
            </span>
            <span>{link.label}</span>
          </a>
        ))}
      </nav>

    </div>
  );
}
