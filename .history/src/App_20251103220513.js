import "./App.css";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import { Outlet } from "react-router-dom";
import ShopRouter from "./router/ShopRouter";

function App() {
  return (
    <div>
      <header>
        <Header />
      </header>
      <main>
        <ShopRouter />
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;
