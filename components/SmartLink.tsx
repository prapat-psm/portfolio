"use client";

import { TransitionLink } from "@/components/PageTransition/TransitionLink";

type SmartLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
};

/** Link for CMS-typed hrefs: in-site paths get the pixel transition, the rest open in a new tab. */
export const SmartLink = ({ href, children, ...rest }: SmartLinkProps) => {
  if (href.startsWith("/")) {
    return (
      <TransitionLink href={href} {...rest}>
        {children}
      </TransitionLink>
    );
  }
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
};
