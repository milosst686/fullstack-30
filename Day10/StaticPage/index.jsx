import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root"));
root.render(<h1>Hello from React!</h1>);

/**
 * Challenge: Set up a React app from scratch again.
 * This time, try rendering an unordered list with 2-3 list items inside
 * with why you're excited to be learning React.
*/

import ReactDOM from "react-dom/client";
ReactDOM.createRoot(document.querySelector("#root")).render(
    <ul>
        <li> Great lessons</li>
        <li>There is option for copy paste</li>
        <li>There is type with section as well</li>
    </ul>
)


//createElement - old function
import { createElement } from "react";

const reactElement = createElement("h1", null, "What is createElement ?");

console.log(reactElement);

root.render(
    reactElement
)
