import { Head, Html, Main, NextScript } from "next/document";
import { BODY_STYLE } from "../styles/documentStyles";

const Document = () => (
  <Html lang="en">
    <Head />
    <body className={BODY_STYLE}>
      <Main />
      <NextScript />
    </body>
  </Html>
);

export default Document;
