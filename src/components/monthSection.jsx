import { getQuote } from "../utils/quotes";
import EntryCard from "./entryCard";
import {
  HEADING_STYLE,
  LINE_STYLE,
  LIST_STYLE,
  QUOTE_STYLE,
  SECTION_STYLE,
} from "../styles/monthSectionStyles";

const MonthSection = ({ month }) => (
  <section className={SECTION_STYLE}>
    <h2 className={HEADING_STYLE}>
      <span className={LINE_STYLE} />
      {month.label}
      <span className={LINE_STYLE} />
    </h2>
    <p className={QUOTE_STYLE}>{getQuote(month.key)}</p>
    <div className={LIST_STYLE}>
      {month.entries.map((entry) => (
        <EntryCard key={entry.id} entry={entry} />
      ))}
    </div>
  </section>
);

export default MonthSection;
