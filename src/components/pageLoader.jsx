import Image from "next/image";
import { useEffect, useState } from "react";
import logo from "../icons/logo.png";
import {
  HIDDEN_STYLE,
  LOGO_STYLE,
  OVERLAY_STYLE,
  TEXT_STYLE,
} from "../styles/pageLoaderStyles";

const PageLoader = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const fonts = document.fonts?.ready ?? Promise.resolve();

    fonts.then(() => setIsReady(true));
  }, []);

  return (
    <div
      className={isReady ? `${OVERLAY_STYLE} ${HIDDEN_STYLE}` : OVERLAY_STYLE}
      aria-hidden={isReady}
    >
      <Image className={LOGO_STYLE} src={logo} alt="" />
      <p className={TEXT_STYLE}>Opening Ghosary…</p>
    </div>
  );
};

export default PageLoader;
