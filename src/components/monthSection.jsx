import EntryCard from "./entryCard";

const SECTION_STYLE = "mb-12";
const HEADING_STYLE =
  "font-title sticky top-0 z-10 mb-5 flex items-center gap-4 bg-paper py-3 text-2xl font-semibold text-faded";
const LINE_STYLE = "h-px flex-1 bg-faded/30";

const MonthSection = ({ month }) => (
  <section className={SECTION_STYLE}>
    <h2 className={HEADING_STYLE}>
      <span className={LINE_STYLE} />
      {month.label}
      <span className={LINE_STYLE} />
    </h2>
    <div className="space-y-6">
      {month.entries.map((entry) => (
        <EntryCard key={entry.id} entry={entry} />
      ))}
    </div>
  </section>
);

export default MonthSection;
