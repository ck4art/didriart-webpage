import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
export { pages, origin, legacyTarget } from "./pages";
export function render(path: string) {
    return renderToString(<StaticRouter location={path}><App /></StaticRouter>);
}
