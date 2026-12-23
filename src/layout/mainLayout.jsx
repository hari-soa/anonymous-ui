import Head from "next/head";
import appleIcon from "../icons/appleIcon.png";
import icon from "../icons/icon.png";
import { MAIN_STYLE } from "../styles/mainLayoutStyles";

const DESCRIPTION =
  "Write your thoughts, stories and feelings freely. No name, no account.";

const MainLayout = ({ children }) => (
  <>
    <Head>
      <title>Anonymous · A public journal</title>
      <meta name="description" content={DESCRIPTION} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href={icon.src} />
      <link rel="apple-touch-icon" href={appleIcon.src} />
    </Head>
    <main className={MAIN_STYLE}>{children}</main>
  </>
);

export default MainLayout;
