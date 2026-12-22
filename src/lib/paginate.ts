export const LINES_PER_PAGE = 20;
export const CHARACTERS_PER_LINE = 60;

const CHARACTERS_PER_PAGE = LINES_PER_PAGE * CHARACTERS_PER_LINE;

const countLines = (paragraph: string) =>
  Math.max(1, Math.ceil([...paragraph].length / CHARACTERS_PER_LINE));

const splitLongParagraph = (paragraph: string) => {
  const chunks: string[] = [];
  let rest = [...paragraph];

  while (rest.length > CHARACTERS_PER_PAGE) {
    const lastSpace = rest.lastIndexOf(" ", CHARACTERS_PER_PAGE - 1);
    const end = lastSpace > 0 ? lastSpace + 1 : CHARACTERS_PER_PAGE;

    chunks.push(rest.slice(0, end).join(""));
    rest = rest.slice(end);
  }

  return [...chunks, rest.join("")];
};

export const paginate = (content: string) => {
  const pages: string[] = [];
  let page: string[] = [];
  let usedLines = 0;

  for (const paragraph of content.split(/\r?\n/).flatMap(splitLongParagraph)) {
    const lines = countLines(paragraph);

    if (page.length > 0 && usedLines + lines > LINES_PER_PAGE) {
      pages.push(page.join("\n"));
      page = [];
      usedLines = 0;
    }

    page.push(paragraph);
    usedLines += lines;
  }

  return [...pages, page.join("\n")];
};
