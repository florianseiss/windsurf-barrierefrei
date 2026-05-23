import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { UeberMich } from "./pages/UeberMich";
import { EaaGesetz } from "./pages/EaaGesetz";
import { Faq } from "./pages/Faq";
import { Glossar } from "./pages/Glossar";
import { Blog } from "./pages/Blog";
import { Kontakt } from "./pages/Kontakt";
import { Impressum } from "./pages/Impressum";
import { Datenschutz } from "./pages/Datenschutz";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/ueber-mich" element={<UeberMich />} />
        <Route path="/eaa-gesetz" element={<EaaGesetz />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/glossar" element={<Glossar />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
      </Route>
    </Routes>
  );
}
