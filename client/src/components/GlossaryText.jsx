import { useState } from 'react';

const GLOSSARY = {
  phacoemulsification: 'Using ultrasonic vibrations to break up a cloudy eye lens for removal.',
  capsulorhexis: 'A continuous circular tear made in the anterior lens capsule during cataract surgery.',
  viscoelastic: 'A gel-like solution injected into the eye to protect tissues and maintain chamber depth.',
  intraocular: 'Located or occurring within the eyeball.',
  pneumoperitoneum: 'The presence of gas (usually CO2) in the peritoneal cavity to create space for laparoscopy.',
  peritonitis: 'Inflammation of the peritoneum, the thin membrane lining the abdominal cavity.',
  cholelithiasis: 'The formation of gallstones inside the gallbladder.',
  endophthalmitis: 'A serious infection inside the eye, usually following surgery or trauma.',
  hemostasis: 'The stopping of bleeding during surgery.',
};

export default function GlossaryText({ text }) {
  const [activeTerm, setActiveTerm] = useState(null);
  if (!text) return null;

  const terms = Object.keys(GLOSSARY);
  const regex = new RegExp(`\\b(${terms.join('|')})\\b`, 'gi');
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, i) => {
        const lower = part.toLowerCase();
        if (GLOSSARY[lower]) {
          return (
            <span key={i} className="relative inline-block">
              <button
                type="button"
                onClick={() => setActiveTerm(activeTerm === i ? null : i)}
                className="underline decoration-dotted decoration-medical-500 text-medical-700 dark:text-medical-300 font-medium cursor-help"
              >
                {part}
              </button>
              {activeTerm === i && (
                <span className="absolute z-40 left-0 bottom-full mb-1.5 w-64 p-2.5 rounded-xl bg-slate-900 text-white text-xs shadow-lg">
                  <strong className="capitalize block mb-0.5">{lower}</strong>
                  {GLOSSARY[lower]}
                </span>
              )}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}
