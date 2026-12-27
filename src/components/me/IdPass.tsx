import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { useRef } from 'react';
import { Image } from 'react-bootstrap';
import './IdPass.css';
import useLanyardDrop, { strapPath } from './useLanyardDrop';

type Props = {
  name: string;
  role: string;
  tagline: string;
  photo: string;
  links: { title: string; href: string; icon: IconDefinition }[];
};

const STRAP_REPEAT = 3;
const REST_PATH = strapPath();

/*
 * Drawn at 1 unit = 1px with the card's top edge at y=80 and its slot at
 * y=88-96 (see .id-pass__clasp / .id-pass__slot). The clip paths thread the
 * hook through the card: the gate drops behind the top edge, the hook arm
 * crosses in front of it and its tip curls back through the slot.
 */
const HOOK_TRANSFORM = 'translate(-3.5 19) scale(0.36)';

const Clasp = () => (
  <svg
    className='id-pass__clasp'
    viewBox='0 0 64 100'
    fill='none'
    aria-hidden='true'
  >
    <defs>
      <linearGradient id='id-pass-ring' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stopColor='#5a5a5e' />
        <stop offset='0.3' stopColor='#c9c9cd' />
        <stop offset='0.55' stopColor='#6a6a6f' />
        <stop offset='0.8' stopColor='#b9b9be' />
        <stop offset='1' stopColor='#4a4a4e' />
      </linearGradient>
      <linearGradient id='id-pass-dark' x1='0' y1='0' x2='1' y2='0'>
        <stop offset='0' stopColor='#4b4b4e' />
        <stop offset='0.3' stopColor='#29292b' />
        <stop offset='0.75' stopColor='#38383a' />
        <stop offset='1' stopColor='#1d1d1f' />
      </linearGradient>
      <linearGradient id='id-pass-edge' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0' stopColor='#2c2c2e' />
        <stop offset='0.45' stopColor='#77777b' />
        <stop offset='0.75' stopColor='#d0d0d4' />
        <stop offset='1' stopColor='#7d7d82' />
      </linearGradient>
      <clipPath id='id-pass-behind-card'>
        <rect width='64' height='80' />
      </clipPath>
      <clipPath id='id-pass-through-slot'>
        <path d='M0 0 H64 V96 H12 V88 H31 V80 H0 Z' />
      </clipPath>
    </defs>

    {/* D-ring: its top bar is hidden inside the strap fold */}
    <path
      d='M10 3 H54 Q59 3 59 8 C59 20 47 28 32 28 C17 28 5 20 5 8 Q5 3 10 3 Z'
      stroke='#3b3b3f'
      strokeWidth='4'
    />
    <path
      d='M10 3 H54 Q59 3 59 8 C59 20 47 28 32 28 C17 28 5 20 5 8 Q5 3 10 3 Z'
      stroke='url(#id-pass-ring)'
      strokeWidth='2.8'
    />

    {/* Spring gate, behind the card */}
    <g clipPath='url(#id-pass-behind-card)'>
      <g transform={HOOK_TRANSFORM}>
        <path d='M75 118 L89 106 L80 124 L69 182 H60 Z' fill='#a9a9ad' />
        <path
          d='M67 105 L77 118 L62 182 H51 Z'
          fill='url(#id-pass-dark)'
          stroke='#8d8d92'
          strokeWidth='1.5'
        />
      </g>
    </g>

    {/* Body and hook arm, in front of the card and into the slot */}
    <g className='id-pass__hook'>
      <g clipPath='url(#id-pass-through-slot)'>
        <g transform={HOOK_TRANSFORM} strokeLinejoin='round'>
          <path
            d='M122 81 L149 87 Q159 90 157 102 L155 110 Q152 120 141 117 L125 112 Z'
            fill='url(#id-pass-dark)'
            stroke='#a5a5aa'
            strokeWidth='2.5'
          />
          <path
            d='M112 49 L125 50 L131 84 L137 122 Q142 152 136 172 Q128 198 110 208 Q90 216 72 204 Q60 195 56 180 L70 180 Q74 196 95 202 Q118 196 124 170 Z'
            fill='url(#id-pass-edge)'
          />
          <path
            d='M77 51 L114 49 L121 85 L130 125 Q134 160 123 184 Q112 204 95 206 Q72 206 62 180 L68 180 Q76 197 92 198 Q108 198 115 180 Q121 160 114 135 L105 113 Q97 104 87 108 Q79 111 72 107 Q67 103 69 94 Z'
            fill='url(#id-pass-dark)'
            stroke='#99999e'
            strokeWidth='1.5'
          />
          <circle
            cx='90'
            cy='88'
            r='6.5'
            fill='#29292b'
            stroke='#a5a5aa'
            strokeWidth='2'
          />
          <g fill='url(#id-pass-dark)' stroke='#a5a5aa' strokeWidth='2'>
            <rect x='83' y='3' width='32' height='18' rx='4' />
            <rect x='80' y='17' width='38' height='18' rx='3' />
            <rect x='74' y='34' width='50' height='17' rx='3' />
          </g>
        </g>
      </g>
    </g>
  </svg>
);

const IdPass = ({ name, role, tagline, photo, links }: Props) => {
  const passRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<SVGPathElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  useLanyardDrop(passRef, strapRef, bodyRef);

  return (
    <div className='id-pass' ref={passRef}>
      {/* Runs on behind the opaque sticky header, so it always hangs from it */}
      <svg className='id-pass__strap' aria-hidden='true'>
        <defs>
          <path id='id-pass-strap-path' ref={strapRef} d={REST_PATH} />
        </defs>
        <use href='#id-pass-strap-path' stroke='#0c0c10' strokeWidth='46' />
        <use href='#id-pass-strap-path' stroke='#121217' strokeWidth='34' />
        <use href='#id-pass-strap-path' stroke='#18181e' strokeWidth='22' />
        <text className='id-pass__strap-text' textAnchor='end' dy='0.35em'>
          <textPath href='#id-pass-strap-path' startOffset='97.5%'>
            {`\u00a0 · \u00a0${role}\u00a0 · \u00a0${name}`.repeat(STRAP_REPEAT)}
          </textPath>
        </text>
      </svg>
      <div className='id-pass__body' ref={bodyRef}>
        <Clasp />
        <div className='id-pass__card'>
          <span className='id-pass__slot' />
          <div className='id-pass__header'>
            <span>{tagline}</span>
            <span>#01</span>
          </div>
          <div className='id-pass__photo'>
            <Image src={photo} alt={name} />
          </div>
          <div className='id-pass__name'>{name}</div>
          <div className='id-pass__role'>{role}</div>
          {links.length > 0 && (
            <div className='id-pass__contact'>
              <span>Let&apos;s connect</span>
              <span className='id-pass__links'>
                {links.map(({ title, href, icon }) => (
                  <a
                    key={title}
                    className='id-pass__link'
                    href={href}
                    title={title}
                    aria-label={title}
                    target='_blank'
                    rel='noreferrer'
                  >
                    <Icon icon={icon} />
                  </a>
                ))}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IdPass;
