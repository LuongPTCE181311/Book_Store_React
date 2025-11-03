import { Container, Nav, Navbar } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Nav
            className="me-auto"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              minWidth: "150px",
            }}
          >
            <img
              src="/images/logo.png"
              alt="logo"
              style={{ width: "160px", objectFit: "contain" }}
            />
            <Nav.Link
              as={Link}
              to="/"
              className={`fw-bold px-2 py-2 rounded ${
                location.pathname === "/" ? "fw-bold text-light" : ""
              }`}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/books"
              className={`fw-bold ms-2 px-2 py-2 rounded ${
                location.pathname === "/books" ? "fw-bold text-light" : ""
              }`} 
            >
              Books
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/contact"
              className={`fw-bold ms-2 px-2 py-2 rounded ${
                location.pathname === "/contact" ? "fw-bold text-light" : ""
              }`}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
