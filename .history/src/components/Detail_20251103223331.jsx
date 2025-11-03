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
        <h3 className="fw-bold mb-4" style={{ width: "575px" }}>
            {fruit.title}
          </h3>

          <p className="mb-4">
            <strong>Price:</strong>{" "}
            <span className="">{fruit.price}</span>
          </p>

          <p className="mb-4">
            <strong>Stock: </strong> {fruit.stock}
          </p>
          <p className="mb-4">
            <strong>Nutrition: </strong> {fruit.nutrition}
          </p>
          <p className="mb-4">{fruit.description}</p>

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
