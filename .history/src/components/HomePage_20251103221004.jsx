const HomePage = () => {
    const [books, setBooks] = useState([]);
      const [error, setError] = useState("");
    
      const fetchData = async () => {
        try {
          const contentFetch = await fetch("http://localhost:5001/books");
          const data = await contentFetch.json();
          setBooks(data);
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
        </>
     );
}
 
export default HomePage;