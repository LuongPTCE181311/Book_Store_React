import { Container, Nav, Navbar } from "react-bootstrap";

const Footer = () => {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="mt-3">
        <Container fluid>
          <Nav
            className="me-auto"
            style={{
              display: "flex",
              alignItems: "center",
              paddingLeft: "35%",
              color: "white",
              padding: "30 0 30 0",
            }}
          >
            PE TEST SUMMER 2025 FER202 Spring 2025 Book Store. All Rights
            Reserved
          </Nav>
        </Container>
      </Navbar>
    </>
  );
};

export default Footer;
