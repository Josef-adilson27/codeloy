import  MentorCTA  from "./Mentor-CTA";
import MentorExample from "./Mentor-example";
import MentorFAQ from "./Mentor-FAQ";
import MentorHero from "./Mentor-Hero";
import MentorHowWorks from "./Mentor-how-works";
import MentorTestimonials from "./Mentor-testimonials";
import MentoWhatGets from "./Mentor-what-gets";
import MentorWhy from "./Mentor-why";


export function MentorMentorPage() {
  return (
    
  <div className="flex flex-col py-[50px] px-5">
      <MentorHero/>
      <MentorWhy/>
      <MentorHowWorks/>
      <MentoWhatGets/>
      <MentorExample/>
      <MentorFAQ/>
    </div>
  );
}
