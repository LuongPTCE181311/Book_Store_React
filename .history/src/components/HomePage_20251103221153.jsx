import { useEffect, useState } from "react";

const HomePage = () => {
    const [home, setHome] = useState({});
      const [error, setError] = useState("");
    
      const fetchData = async () => {
        try {
          const contentFetch = await fetch("http://localhost:5001/home");
          const data = await contentFetch.json();
          setHome(data);
          console.log(data);
        } catch (err) {
          setError(err.message);
        }
      };
    
      useEffect(() => {
        fetchData();
      }, []);
    return ( 
        <>
        <Con></Con>
        </>
     );
}
 
export default HomePage;