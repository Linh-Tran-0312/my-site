import { forwardRef } from 'react';
import SectionWrapper from '../share/SectionWrapper';
import ExperienceItem from './ExperienceItem';
import { HexCell } from './Hexagons/hexTypes';
import './Work.css';
export type Experience = {
  period: string;
  position: string;
  company: string;
  descriptionParagraphs: string[];
  hexagons: HexCell[];
};
const Work = forwardRef<HTMLDivElement, { experience: Experience[] }>(
  ({ experience }, ref) => {
    return (
      <SectionWrapper ref={ref} title='🏢 Where I Work'>
        {experience.map((e, i) => (
          <ExperienceItem
            key={`${e.company}-${i}`}
            experience={e}
            reverse={i % 2 === 1}
          />
        ))}
      </SectionWrapper>
    );
  }
);

export default Work;
