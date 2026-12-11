import React from 'react';

interface InkTextProps {
  text: string;
  className?: string;
}

const InkText: React.FC<InkTextProps> = ({ text, className = '' }) => {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block mr-[0.25em] whitespace-nowrap">
          {word.split('').map((char, charIndex) => (
            <span
              key={charIndex}
              className="ink-char inline-block transition-all duration-500"
              style={{
                transitionDelay: `${(wordIndex * 3 + charIndex) * 15}ms`,
              }}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

export default InkText;