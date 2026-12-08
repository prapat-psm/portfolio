import { SmartLink } from "@/components/SmartLink";
import { cn } from "@/libs/cn";
import { SOCIAL_LABELS, type SocialLink } from "@/libs/profile";

type SocialLinksProps = { socials: SocialLink[]; className?: string };

/** Pixel tag links to GitHub, LinkedIn, email… Renders nothing when the list is empty. */
export const SocialLinks = ({ socials, className }: SocialLinksProps) => {
  if (socials.length === 0) return null;
  return (
    <ul aria-label="Social links" className={cn("flex flex-wrap gap-3 p-0.5", className)}>
      {socials.map((social) => (
        <li key={social.url}>
          <SmartLink href={social.url} className="pixel-tag block text-on-surface-variant">
            {SOCIAL_LABELS[social.platform]}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
};
