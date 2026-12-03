/* eslint-disable react-refresh/only-export-components -- point d'entrée du prérendu, pas un module de composants */
// Rendu au build (prérendu) : même application, avec un routeur statique sur l'adresse demandée.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App.jsx";
import LangProvider from "./LangProvider.jsx";

export const render = (url) =>
  renderToString(
    <StaticRouter location={url}>
      <LangProvider>
        <App />
      </LangProvider>
    </StaticRouter>
  );

export { getSeo, ROUTES, SITE_URL } from "./seo.js";
