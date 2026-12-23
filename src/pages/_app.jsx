import "@fontsource/dancing-script/700.css";
import "@fontsource/kalam/400.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/400-italic.css";
import MainLayout from "../layout/mainLayout";
import "../styles/globals.css";

const App = ({ Component, pageProps }) => (
  <MainLayout>
    <Component {...pageProps} />
  </MainLayout>
);

export default App;
