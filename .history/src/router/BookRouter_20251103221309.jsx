import { Route, Routes } from "react-router-dom";
import Content from "../components/ContentHome";
import Shirts from "../components/Shirts";
import Detail from "../components/Detail";
import Contact from "../components/Contact";
import HomePage from "../components/HomePage";

const BookRouter = () => {
  return (
    <Routes>
      <Route index path="/" element={<HomePage />} />
      <Route path="/shirts" element={<Shirts />} />
      <Route path="/shirts/:id" element={<Detail />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default BookRouter;
