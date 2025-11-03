import { createContext, useEffect, useState } from "react";

export const ShirtContext = createContext();

const ShirtProvider = ({ children }) => {
  const [shirt, setShirt] = useState([]);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const contentFetch = await fetch("http://localhost:5000/shirts");
      const data = await contentFetch.json();
      setShirt(data);
      console.log(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <ShirtContext.Provider value={{ shirt, error }}>
      {children}
    </ShirtContext.Provider>
  );
};

export default ShirtProvider;
