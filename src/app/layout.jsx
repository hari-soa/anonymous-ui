import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/400-italic.css";
import "@fontsource/caveat/500.css";
import "./globals.css";

export const metadata = {
  title: "Anonymous · A public journal",
  description:
    "Write your thoughts, stories and feelings freely. No name, no account.",
};

const RootLayout = ({ children }) => (
  <html lang="en">
    <body className="min-h-dvh antialiased">{children}</body>
  </html>
);

export default RootLayout;
