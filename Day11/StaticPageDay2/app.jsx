
import {createRoot} from "react-dom/client";
import Main from "./Components/Main";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

const root = createRoot(document.getElementById("root"));
root.render(
    //<h1>This is just warmup challenge</h1>
    <>   
        <Header/>
        <Main />
        <Footer />
    </>
)

