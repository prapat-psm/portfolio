import { SocialLinks } from "@/components/SocialLinks";
import { getProfile } from "@/libs/data";
import { getHeroContent } from "@/libs/profile";

const Footer = async () => {
  const { socials } = getHeroContent(await getProfile());

  return (
    <footer className="py-4 px-8 bg-surface-container text-on-background flex flex-col items-center gap-3">
      <SocialLinks socials={socials} className="justify-center" />
      <p className="text-center tracking-wider">Crafted with ❤️ by Prapat</p>
    </footer>
  );
};

export { Footer };
