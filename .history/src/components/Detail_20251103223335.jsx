import { useContext } from "react";
import { Badge, Button, Col, Container, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { BookContext } from "../context/BookContext";


const Detail = () => {
  const { id } = useParams();
  const { books } = useContext(BookContext);
  const fruit = books.find((c) => c.id === id);
  const navigate = useNavigate();

  return (
    <Container className="my-5">
      <Row className="align-items-start">
        
        <Col md={5} className="text-center">
          <div
            style={{
              width: "100%",
              height: "460px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={`/${fruit.image}`}
              alt={fruit.title}
              style={{
                width: "100%",
                height: "100%",
              }}
            />
          </div>
        </Col>

        <Col md={7}>
          
          <Button variant="success" onClick={() => navigate("/")}>
            Back to Fruits List
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default Detail;
