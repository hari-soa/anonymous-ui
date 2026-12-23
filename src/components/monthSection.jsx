import EntryCard from "./entryCard";
import {
  MONTH_HEADING_STYLE,
  MONTH_LINE_STYLE,
  MONTH_LIST_STYLE,
  MONTH_SECTION_STYLE,
} from "../styles/styles";

const MonthSection = ({ month }) => (
  <section className={MONTH_SECTION_STYLE}>
    <h2 className={MONTH_HEADING_STYLE}>
      <span className={MONTH_LINE_STYLE} />
      {month.label}
      <span className={MONTH_LINE_STYLE} />
    </h2>
    <div className={MONTH_LIST_STYLE}>
      {month.entries.map((entry) => (
        <EntryCard key={entry.id} entry={entry} />
      ))}
    </div>
  </section>
);

export default MonthSection;
