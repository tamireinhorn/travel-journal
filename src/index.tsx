import {createRoot} from "react-dom/client"
import App from "./app"

/**
 * Challenge:
 * 
 * - Create a "components" folder and a Header component.
 *   Render the Header inside the App component.
 * - Follow the Travel Journal design to build the Header
 *   for our page.
 */

const root = createRoot(document.getElementById("root"))
root.render(<App/>)