import "./App.css";

import Footer from "./layout/Footer";
import { Outlet } from "react-router-dom";
import BookRouter from "./router/BookRouter";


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
