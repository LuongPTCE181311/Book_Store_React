import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";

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
        <Container>
            <h2>{home.title}</h2>
            <div>{home.content}</div>
        </Container>
        </>
     );
}
 
export default HomePage;