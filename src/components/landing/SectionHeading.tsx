import React from 'react';

interface SectionHeadingProps {
  number: string;
  title: string;
  accentColor: string;
}

/**
 * Cabeçalho padrão das seções do Figma:
 * Ex: "01/ QUEM SOMOS?" com o número e título em branco condensado
 * e a barra "/" destacada em vermelho.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  title,
  accentColor,
}) => {
  return (
    <div className="flex items-center justify-center mb-12 md:mb-16 select-none">
      <h2 className="font-display-condensed text-3xl sm:text-4xl md:text-[42px] uppercase tracking-wide text-white flex items-center">
        <span>{number}</span>
        <span style={{ color: accentColor }} className="mx-0.5">
          /
        </span>
        <span className="ml-2">{title}</span>
      </h2>
    </div>
  );
};
