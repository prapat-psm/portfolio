import { getWorkExperiences } from "@/libs/data";
import { WorkExperienceTimeline } from "./WorkExperienceTimeline";

const WorkExperience = async () => {
  const experiences = await getWorkExperiences();
  return <WorkExperienceTimeline experiences={experiences} />;
};

export { WorkExperience };
