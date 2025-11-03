import { Route, Routes } from "react-router-dom";
import Content from "../components/ContentHome";
import Shirts from "../components/Shirts";
import Detail from "../components/Detail";
import Contact from "../components/Contact";

const ShopRouter = () => {
  return (
    <Routes>
      <Route index path="/" element={<Content />} />
      <Route path="/shirts" element={<Shirts />} />
      <Route path="/shirts/:id" element={<Detail />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default ShopRouter;
