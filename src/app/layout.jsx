import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/400-italic.css";
import "@fontsource/caveat/500.css";
import "./globals.css";
import {
  LAYOUT_BODY_STYLE,
} from "../styles/styles";

export const metadata = {
  title: "Anonymous · A public journal",
  description:
    "Write your thoughts, stories and feelings freely. No name, no account.",
};

const RootLayout = ({ children }) => (
  <html lang="en">
    <body className={LAYOUT_BODY_STYLE}>{children}</body>
  </html>
);

export default RootLayout;
