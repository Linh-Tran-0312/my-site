import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { forwardRef } from 'react';
import { Col, Row } from 'react-bootstrap';
import { CardProps, CustomCard } from '../share/custom-card/CustomCard';
import SectionWrapper from '../share/SectionWrapper';
import './Code.css';

export type Skill = { label: string; value: string };

const Code = forwardRef<
  HTMLDivElement,
  { projects: CardProps[]; skills: Skill[]; githubLink?: string }
>(({ projects, skills, githubLink }, ref) => {
    return (
      <SectionWrapper
        ref={ref}
        title={
          <span className='code-title'>
            <span>💻 What I Code</span>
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
        <Row className='d-flex mt-4 projects'>
          <Row className='mb-4 column-reverse'>
            <Col lg={4} sm={12} className='first-project-card'>
              <CustomCard {...projects[0]} tooltip='Open in Github' />
            </Col>
            <Col lg={8} sm={12}>
              <div className='border w-100 h-100 code-background p-4'>
                <Row className='h-100'>
                  <Col lg={5}></Col>
                  <Col
                    lg={7}
                    sm={12}
                    className='d-flex justify-content-center h-100 align-items-start'
                  >
                    <div className='bg-white-blur p-4 h-100'>
                      <h5> My Skills</h5>
                      {skills.map((skill, i) => (
                        <p key={i}>
                          <strong>{skill.label}</strong>: {skill.value}
                        </p>
                      ))}
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
          <Row>
            {projects.map((project, index) =>
              index !== 0 ? (
                <Col key={project.id} lg={4} sm={12} className='mb-4'>
                  <CustomCard {...project} tooltip='Open in Github' />
                </Col>
              ) : null
            )}
          </Row>
        </Row>
      </SectionWrapper>
    );
  }
);

export default Code;
