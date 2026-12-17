import React from 'react';

interface AlternatingTextProps {
  children: string;
  italicLast?: boolean;
}

export default function AlternatingText({ children, italicLast = false }: AlternatingTextProps) {
  if (typeof children !== 'string') return <>{children}</>;
  
  const words = children.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, idx) => {
        const isBlue = idx % 2 === 0;
        const isLast = italicLast && idx === words.length - 1;
        const color = isBlue ? '#0055DA' : '#111111';

        if (isLast) {
          return (
            <em
              key={idx}
              className={`font-serif italic font-normal tracking-normal pr-0.5 ${isBlue ? 'text-[#0055DA]' : 'text-[#111111]'}`}
              style={{
                color,
                WebkitTextFillColor: color,
                background: 'none',
                display: 'inline-block',
              }}
            >
              {word}
            </em>
          );
        }

        return (
          <span
            key={idx}
            className={isBlue ? 'text-[#0055DA]' : 'text-[#111111]'}
            style={{
              WebkitTextFillColor: color,
              background: 'none',
              display: 'inline-block'
            }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </>
  );
}
