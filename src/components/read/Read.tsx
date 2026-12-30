import { CSSProperties, forwardRef } from 'react';
import { Col, Row } from 'react-bootstrap';
import SectionWrapper from '../share/SectionWrapper';
import './Read.css';
export type Book = {
  color: string;
  title: string;
  author: string;
  link: string;
  width: string;
  height: string;
  margin: number;
};

// How much of a book's spare width sits on its left, so the pile looks hand-stacked.
const OFFSETS = [0.5, 0, 0.9, 0.3, 1, 0.2, 0.7];

const getSpineStyle = (book: Book, index: number) => {
  const width = Math.min(parseFloat(book.width) || 96, 100);
  return {
    '--spine-color': book.color,
    width: `${width}%`,
    marginLeft: `${(100 - width) * OFFSETS[index % OFFSETS.length]}%`,
  } as CSSProperties;
};

const Read = forwardRef<HTMLDivElement, { books: Book[] }>(({ books }, ref) => {
  return (
    <SectionWrapper title='📚 What I Read' ref={ref}>
      <Row className='py-2 mt-4'>
        <Col lg={6} md={12} xs={12} className='mb-4'>
          <div className='book-background h-100'>
            <div className='w-100 h-100 px-5 d-flex align-items-center'>
              <div>
                <h5>
                  Reading books is still a gorgeous way
                  <br />
                  to explore the world and the IT field is no exception.
                </h5>
                <p className='text-secondary'>
                  Reviews of the recent books I have read and the interesting
                  things <br /> I learned from them.
                </p>
              </div>
            </div>
          </div>
        </Col>
        <Col
          lg={6}
          md={12}
          xs={12}
          className='d-flex flex-column justify-content-end mb-4'
        >
          <div className='book-stack'>
            {books.map((b, i) => (
              <a
                href={b.link}
                target='_blank'
                className='book'
                style={getSpineStyle(b, i)}
                title={`View review of ${b.title}`}
                referrerPolicy='no-referrer'
                key={b.title}
              >
                <span className='book__title'>{b.title}</span>
                <i className='book__author'>{b.author}</i>
              </a>
            ))}
          </div>
        </Col>
      </Row>
    </SectionWrapper>
  );
});

export default Read;
