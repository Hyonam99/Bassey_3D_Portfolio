import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

import { experiences } from "../constants/mocked-data";

const ExperienceCard = () => (

  <VerticalTimeline>

    {experiences.map((experience) => (

      <VerticalTimelineElement
        key={experience.title}
        contentStyle={{ background: "rgb(var(--c-tertiary))", color: "rgb(var(--c-ink))", boxShadow: "0 3px 0 rgb(var(--c-line))" }}
        contentArrowStyle={{ borderRight: "7px solid rgb(var(--c-tertiary))" }}
        date={experience.date}
        iconStyle={{ background: experience.iconBg }}
        // icon={
        //   <div className="flex justify-center items-center w-full h-full">
        //     <img
        //       src={experience.icon}
        //       alt={experience.company_name}
        //       className="w-[60%] h-[60%] object-contain"
        //     />
        //   </div>
        // }
      >
        <div>
          <h3 className="text-white text-bold text-[24px]">
            {experience.title}
          </h3>
          <p className="text-[16px] text-secondary font-semibold m-0">
            {experience.company_name}
          </p>
        </div>

        <ul className="mt-5 list-disc ml-5 space-y-2">
          {experience.points.map((point, i) => (
            <li
              key={`point-${i}`}
              className="text-white-100 text-[14px] pl-1 tracking-wider"
            >
              {point}
            </li>
          ))}
        </ul>
      </VerticalTimelineElement>
    ))}

  </VerticalTimeline>
);

export default ExperienceCard;
