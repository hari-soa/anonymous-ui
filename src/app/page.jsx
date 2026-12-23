import Image from "next/image";
import Journal from "../components/journal";
import {
  PAGE_HEADER_STYLE,
  PAGE_LOGO_STYLE,
  PAGE_MAIN_STYLE,
  PAGE_SUBTITLE_STYLE,
  PAGE_TITLE_STYLE,
} from "../styles/styles";

const HomePage = () => (
  <main className={PAGE_MAIN_STYLE}>
    <header className={PAGE_HEADER_STYLE}>
      <Image
        className={PAGE_LOGO_STYLE}
        src="/logo.jpg"
        alt="A little ghost writing in a journal"
        width={736}
        height={736}
        preload
      />
      <h1 className={PAGE_TITLE_STYLE}>Anonymous</h1>
      <p className={PAGE_SUBTITLE_STYLE}>
        A public journal. No name, no account, only what you feel.
      </p>
    </header>
    <div>
      <Journal />
    </div>
  </main>
);

export default HomePage;
