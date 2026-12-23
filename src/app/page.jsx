import Journal from "../components/journal";

const HEADER_STYLE = "mb-10 text-center";
const TITLE_STYLE =
  "font-title text-5xl font-semibold tracking-wide sm:text-6xl";
const SUBTITLE_STYLE = "mx-auto mt-3 max-w-md italic text-faded";

const HomePage = () => (
  <main className="mx-auto w-full max-w-2xl px-4 pb-32 pt-10 sm:px-6 sm:pt-16">
    <header className={HEADER_STYLE}>
      <h1 className={TITLE_STYLE}>Anonymous</h1>
      <p className={SUBTITLE_STYLE}>
        A public journal. No name, no account, only what you feel.
      </p>
    </header>
    <Journal />
  </main>
);

export default HomePage;
