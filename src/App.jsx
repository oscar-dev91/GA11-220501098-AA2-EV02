import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Overview from "./sections/Overview";
import Lessons from "./sections/Lessons";
import Practices from "./sections/Practices";
import Conclusion from "./sections/Conclusion";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Overview />
      <Lessons />
      <Practices />
      <Conclusion />
      <Footer />
    </div>
  );
}
