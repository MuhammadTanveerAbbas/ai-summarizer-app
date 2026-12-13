import Header from "./components/Header";
import Hero from "./components/Hero";
import Demo from "./components/Demo";
import Footer from "./components/Footer";

import "./App.css";

const App = () => (
  <div className="flex min-h-screen flex-col">
    <Header />
    <main className="container-page flex-1">
      <Hero />
      <Demo />
    </main>
    <Footer />
  </div>
);

export default App;
