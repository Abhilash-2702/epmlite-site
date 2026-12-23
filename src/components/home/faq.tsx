import { Band, SectionHead, type BandTone } from "./band";
import { HOME_FAQ } from "./faq-data";
import { nb } from "./nb";

// FAQ band, rendered from HOME_FAQ (the same list feeds the FAQPage
// schema in src/routes/index.tsx).
export function FaqBand({ tone = "navy" }: { tone?: BandTone }) {
  return (
    <Band id="faq" tone={tone}>
      <div className="hp-faq">
        <SectionHead
          eyebrow="FAQ"
          title={
            <>
              Questions finance teams ask <span className="hp-em">before they buy.</span>
            </>
          }
        />
        <div className="hp-faq-list">
          {HOME_FAQ.map((f) => (
            <details key={f.question}>
              <summary>
                <span className="hp-faq-q">{nb(f.question)}</span>
                <span aria-hidden="true">▾</span>
              </summary>
              <p>{nb(f.answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </Band>
  );
}
