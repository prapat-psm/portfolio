import { getProfile } from "@/libs/data";
import { getHeroContent } from "@/libs/profile";
import { getFeaturedProject } from "@/libs/featured-project";
import { getResumeLink, type ResumeLink } from "@/libs/resume";
import { Information } from "./Information";
import { Portrait } from "./Portrait";
import { HeroBackground } from "./HeroBackground";

// Used until a PDF is uploaded in Payload (Globals → Profile → Resume).
// This signed URL expires on 2027-06-29.
const FALLBACK_RESUME: ResumeLink = {
  url: "https://wbcylprqunqsmppnlprf.supabase.co/storage/v1/object/sign/resume/Resume%20Prapat%20Prapatsornmanu.pdf?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mZTc2YmY2Yy1iZTlmLTQxNzItODM5OS0yZWM2ZmZlMWFjNzEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJyZXN1bWUvUmVzdW1lIFByYXBhdCBQcmFwYXRzb3JubWFudS5wZGYiLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzgyNzI0NjMzLCJleHAiOjE4MTQyNjA2MzN9.UcXuZ-LSc2s59f5Syu681xGJIoIERYBZ4dtxVZJrv0c",
  filename: null,
  year: 2026,
};

const Theatre = async () => {
  const profile = await getProfile();
  const hero = getHeroContent(profile);
  const featured = getFeaturedProject(profile?.featuredProject);
  const resume = (profile && getResumeLink(profile)) ?? FALLBACK_RESUME;

  return (
    <section
      id="intro"
      className="c-section flex-1 flex flex-col justify-center gap-8 relative overflow-hidden"
    >
      <HeroBackground />

      <div className="c-container">
        <div className="grid place-items-center grid-cols-6 lg:grid-cols-12 gap-y-10 gap-x-4">
          <div className="col-start-2 col-span-4 lg:col-start-auto lg:col-span-5 lg:order-last">
            <Portrait />
          </div>
          <div className="col-span-6 lg:col-span-7">
            <Information hero={hero} resume={resume} featured={featured} />
          </div>
        </div>
      </div>
    </section>
  );
};

export { Theatre };
