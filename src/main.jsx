/*import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

createRoot(document.querySelector("#root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

import { createRoot } from "react-dom/client";
import Root from "../App.js";

createRoot(document.querySelector("#root")).render(<Root />);
*/

import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Route, Routes } from "react-router-dom";
import { TeamProvider } from "./team.jsx";
import Layout from "./Layout.jsx";
import FieldGuide from "./FieldGuide.jsx";
import Detail from "./Detail.jsx";
import TeamBuilder from "./TeamBuilder.jsx";
import Compare from "./Compare.jsx";
import Quiz from "./Quiz.jsx";
import "./index.css";
import "./theme.css";
//import "@/components/arc/foundation.css";

function Page({ title }) {
  useEffect(() => { document.title = `${title} | Pokédex`; }, [title]);
  return (<><h1>{title}</h1><p>Not built yet.</p></>);
}

createRoot(document.getElementById("root")).render(
  <TeamProvider>
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<FieldGuide />} />
          <Route path="pokemon/:id" element={<Detail />} />
          <Route path="team" element={<TeamBuilder />} />
          <Route path="compare" element={<Compare />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="*" element={<Page title="Page not found" />} />
        </Route>
      </Routes>
    </HashRouter>
  </TeamProvider>
);
