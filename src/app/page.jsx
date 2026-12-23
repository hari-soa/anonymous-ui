import Journal from "../components/journal";
import {
  PAGE_HEADER_STYLE,
  PAGE_MAIN_STYLE,
  PAGE_SUBTITLE_STYLE,
  PAGE_TITLE_STYLE,
} from "../styles/styles";

const HomePage = () => (
  <main className={PAGE_MAIN_STYLE}>
    <header className={PAGE_HEADER_STYLE}>
      <h1 className={PAGE_TITLE_STYLE}>Anonymous</h1>
      <p className={PAGE_SUBTITLE_STYLE}>
        A public journal. No name, no account, only what you feel.
      </p>
    </header>
    <Journal />
  </main>
);

export default HomePage;
