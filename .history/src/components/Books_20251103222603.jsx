import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { Button, Card, Col, Container, Nav, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const Books = () => {
  const { books } = useContext(BookContext);
  return (
    <>
      <Container className="py-4">
        <h2 className="fw-bold mb-4">Book List</h2>
        <Row className="g-4">
          {books.map((s) => (
            <Col key={s.id} md={3}>
              <Card
                className="h-100 shadow-sm"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                {/* Ảnh giữ đúng tỉ lệ, không bị bóp */}
                <div
                  style={{
                    width: "100%",
                    height: "200px",
                    overflow: "hidden",
                  }}
                >
                  <Card.Img
                    variant="top"
                    src={s.image}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                {/* Body chia đều, nút View Detail luôn ở cuối */}
                <Card.Body
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <h4 className="fw-semibold text-start mb-2">{s.title}</h4>
                    <div className="mb-2">Author: <i>{s.author}</i></div>
                    <div className="mb-2">Price: {s.price}</div>
                    <div className="mb-2">Stock: {s.stock}</div>
                    <div
                      style={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      {s.description}
                    </div>
                  </div>

                  <div className="pt-3">
                    <Nav.Link as={Link} to={`/books/${s.id}`}>
                      <Button variant="success" className="w-100">
                        View Detail
                      </Button>
                    </Nav.Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default Books;
