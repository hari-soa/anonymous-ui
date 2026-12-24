import Head from "next/head";
import NotificationSetup from "../components/notificationSetup";
import PageLoader from "../components/pageLoader";
import Scenery from "../components/scenery";
import SoundButton from "../components/soundButton";
import WhyGhosary from "../components/whyGhosary";
import appleIcon from "../icons/appleIcon.png";
import icon from "../icons/icon.png";
import { MAIN_STYLE, PAGE_STYLE } from "../styles/mainLayoutStyles";

const DESCRIPTION =
  "Write your thoughts, stories and feelings freely. No name, no account.";

const MainLayout = ({ children }) => (
  <>
    <Head>
      <title>Ghosary</title>
      <meta name="description" content={DESCRIPTION} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href={icon.src} />
      <link rel="apple-touch-icon" href={appleIcon.src} />
      <link rel="manifest" href="/manifest.webmanifest" />
      <meta name="theme-color" content="#f5a05c" />
    </Head>
    <NotificationSetup />
    <PageLoader />
    <Scenery />
    <WhyGhosary />
    <SoundButton />
    <div className={PAGE_STYLE}>
      <main className={MAIN_STYLE}>{children}</main>
    </div>
  </>
);

export default MainLayout;
