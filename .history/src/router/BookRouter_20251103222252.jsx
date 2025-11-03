import { Route, Routes } from "react-router-dom";
import Detail from "../components/Detail";
import Contact from "../components/Contact";
import HomePage from "../components/HomePage";
import Books from "../components/Books";

const BookRouter = () => {
  return (
    <Routes>
      <Route index path="/" element={<HomePage />} />
      <Route path="/books" element={<Books />} />
      <Route path="/books/:id" element={<Detail />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default BookRouter;
