interface IRedirections {
  title: string;
  redirectTo: string;
}

export const redirections: IRedirections[] = [
  {
    title: "About us",
    redirectTo: "/about-us",
  },
  {
    title: "Join us",
    redirectTo: "/join-us",
  },
  {
    title: "Faq",
    redirectTo: "/faq",
  },
  {
    title: "Contact us",
    redirectTo: "/contact-us",
  },
];

interface IQuickLinks {
  title: string;
  sections: IRedirections[];
}

interface IAboutUsLinks extends IQuickLinks {}

export const quickLinks: IQuickLinks = {
  title: "Quick Links",
  sections: [
    {
      title: "Game Info",
      redirectTo: "/game-info",
    },
    {
      title: "Support Center",
      redirectTo: "/support-center",
    },
    {
      title: "Join Discord",
      redirectTo: "/join-discord",
    },
    {
      title: "Our Blog",
      redirectTo: "/our-blog",
    },
  ],
};

export const aboutUsLinks: IAboutUsLinks = {
  title: "About Us",
  sections: [
    {
      title: "Privacy Policy",
      redirectTo: "/privacy-policy",
    },
    {
      title: "Terms of Use",
      redirectTo: "/terms-of-use",
    },
    {
      title: "Game Updates",
      redirectTo: "/game-updates",
    },
    {
      title: "Contact Us",
      redirectTo: "/contact-us",
    },
  ],
};

interface IFollowUsLinks {
  title: string;
  paths: string[];
}

export const followUsLinks: IFollowUsLinks = {
  title: "Follow Us",
  paths: ["/icons/linkedin.svg", "/icons/facebook.svg", "/icons/youtube.svg", "/icons/discord.svg"],
};
