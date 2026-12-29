import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { forwardRef } from 'react';
import { Col, Row } from 'react-bootstrap';
import { CardProps, CustomCard } from '../share/custom-card/CustomCard';
import SectionWrapper from '../share/SectionWrapper';
import './Code.css';

export type Skill = { label: string; value: string };

// One row of cards; the order set in admin decides which ones show.
const MAX_PROJECTS = 3;

const Code = forwardRef<
  HTMLDivElement,
  { projects: CardProps[]; skills: Skill[]; githubLink?: string }
>(({ projects, skills, githubLink }, ref) => {
    return (
      <SectionWrapper
        ref={ref}
        title={
          <span className='code-title'>
            <span>💻 What I Build</span>
            {githubLink && (
              <a
                className='code-github'
                href={githubLink}
                target='_blank'
                rel='noreferrer'
              >
                <Icon icon={faGithub} /> More on GitHub
              </a>
            )}
          </span>
        }
      >
        <div className='code-background border p-4 mt-4 mb-4'>
          <Row>
            <Col lg={{ span: 7, offset: 5 }}>
              <div className='bg-white-blur p-4'>
                <h5>My Skills</h5>
                {skills.map((skill, i) => (
                  <p key={i}>
                    <strong>{skill.label}</strong>: {skill.value}
                  </p>
                ))}
              </div>
            </Col>
          </Row>
        </div>
        <Row className='projects'>
          {projects.slice(0, MAX_PROJECTS).map((project) => (
            <Col key={project.id} lg={4} sm={12} className='mb-4'>
              <CustomCard {...project} tooltip='Open in Github' />
            </Col>
          ))}
        </Row>
      </SectionWrapper>
    );
  }
);

export default Code;
