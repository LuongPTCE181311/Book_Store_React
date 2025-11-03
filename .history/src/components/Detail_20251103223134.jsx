import { useContext } from "react";
import { Badge, Button, Col, Container, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { FruitsContext } from "../context/FruitsContext";

const Detail = () => {
  const { id } = useParams();
  const { fruits } = useContext(FruitsContext);
  const fruit = fruits.find((c) => c.id === id);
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
              alt={fruit.name}
              style={{
                width: "100%",
                height: "100%",
              }}
            />
          </div>
        </Col>

        <Col md={7}>
          <h3 className="fw-bold mb-4" style={{ width: "575px" }}>
            {fruit.name}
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

          <Button variant="success" onClick={() => navigate("/")}>
            Back to Fruits List
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default Detail;
