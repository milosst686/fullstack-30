import Info from "/Components/Info.jsx";
import About from "/Components/About.jsx";
import Interest from "/Components/Interest.jsx";
import Footer from "/Components/Footer.jsx";
export default function App(){
  return(
    <div className="app-div">
      <main className="app-main">
        <Info />
        <About />
        <Interest />
        <Footer />
      </main>
    </div>
  )
}