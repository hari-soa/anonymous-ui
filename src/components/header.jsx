import Image from "next/image";
import logo from "../icons/logo.png";
import {
  HEADER_STYLE,
  LOGO_STYLE,
  SUBTITLE_STYLE,
  TEXT_STYLE,
  TITLE_STYLE,
} from "../styles/headerStyles";

const Header = () => (
  <header className={HEADER_STYLE}>
    <Image
      className={LOGO_STYLE}
      src={logo}
      alt="A little ghost writing in a journal"
      preload
    />
    <div className={TEXT_STYLE}>
      <h1 className={TITLE_STYLE}>Ghosary</h1>
      <p className={SUBTITLE_STYLE}>
        A public journal. No name, no account, only what you feel.
      </p>
    </div>
  </header>
);

export default Header;
