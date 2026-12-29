import parse from 'html-react-parser';
import { useEffect, useId, useRef, useState } from 'react';
import HexagonDiagram from './Hexagons/HexagonDiagram';
import { getDefaultHexagonsByCompany } from './Hexagons/defaultHexagons';
import { HexCell } from './Hexagons/hexTypes';
import type { Experience } from './Work';

type Props = {
  experience: Experience;
  reverse?: boolean;
};

// Titles are stored as "Company | Topic". The company name is already the
// heading right above the panel, so only the topic is shown.
function getPanelTitle(cell: HexCell, company: string) {
  const title = cell.popupTitle?.trim() || cell.label;
  const prefix = `${company} |`;
  return title.startsWith(prefix) ? title.slice(prefix.length).trim() : title;
}

const getViewClass = (isActive: boolean) =>
  `work-panel-view${isActive ? ' work-panel-view-active' : ''}`;

function ExperienceItem({ experience, reverse = false }: Props) {
  const { company, period, position, descriptionParagraphs } = experience;
  const cells = experience.hexagons?.length
    ? experience.hexagons
    : getDefaultHexagonsByCompany(company);

  const panelId = useId();
  const contentRef = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState<number>();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = cells.find((cell) => cell.id === selectedId);

  // CSS can't transition to `height: auto`, so follow the content's
  // measured height to resize smoothly when the panel content changes.
  useEffect(() => {
    const el = contentRef.current;
    if (!el) {
      return;
    }
    const observer = new ResizeObserver(() => setPanelHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSelect = (cell: HexCell) =>
    setSelectedId((current) => (current === cell.id ? null : cell.id));

  return (
    <div className={`work-item${reverse ? ' work-item-reverse' : ''}`}>
      <div className='work-header'>
        <div className='d-flex w-100 justify-content-between'>
          <h5>
            <strong>{company}</strong>
          </h5>
          <p>{period}</p>
        </div>
        <p className='text-secondary'>{position}</p>
      </div>

      <div className='work-hexagons'>
        <HexagonDiagram
          cells={cells}
          selectedId={selected?.id}
          panelId={panelId}
          onSelect={handleSelect}
        />
      </div>

      <div
        id={panelId}
        className='work-panel'
        style={{ height: panelHeight }}
        aria-live='polite'
      >
        <div ref={contentRef} className='work-panel-content'>
          {/* Every view stays mounted: on large screens they are stacked so
              the tallest one sets a fixed height (see Work.css). */}
          <div className={getViewClass(!selected)}>
            {descriptionParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          {cells
            .filter((cell) => cell.popupContentHtml && !cell.link)
            .map((cell) => (
              <div
                key={cell.id}
                className={getViewClass(cell.id === selected?.id)}
              >
                <h6 className='work-panel-title'>
                  {getPanelTitle(cell, company)}
                </h6>
                {parse(cell.popupContentHtml ?? '')}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default ExperienceItem;
