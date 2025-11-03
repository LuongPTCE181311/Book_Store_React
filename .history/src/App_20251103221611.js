import "./App.css";


import { Outlet } from "react-router-dom";
import BookRouter from "./router/BookRouter";
import Header from "./layouts/Header";
import Footer from "./layouts/Footer";


function App() {
  return (
    <div>
      <header>
        <Header />
      </header>
      <main>
        <BookRouter />
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;
