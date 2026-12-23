const MONTH_FORMAT = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
});

export const groupByMonth = (entries) =>
  entries.reduce((months, entry) => {
    const date = new Date(entry.createdAt);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
    const current = months.at(-1);

    if (current?.key === key) {
      current.entries.push(entry);
      return months;
    }

    return [
      ...months,
      { key, label: MONTH_FORMAT.format(date), entries: [entry] },
    ];
  }, []);
