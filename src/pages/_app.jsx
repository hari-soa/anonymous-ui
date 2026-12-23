import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/400-italic.css";
import "@fontsource/caveat/500.css";
import MainLayout from "../layout/mainLayout";
import "../styles/globals.css";

const App = ({ Component, pageProps }) => (
  <MainLayout>
    <Component {...pageProps} />
  </MainLayout>
);

export default App;
