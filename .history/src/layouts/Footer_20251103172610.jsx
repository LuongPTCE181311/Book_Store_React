import { Container, Nav, Navbar } from "react-bootstrap";

const Footer = () => {
  return (
    <>
      <Navbar bg="success" data-bs-theme="dark" className="mt-3">
        <Container fluid>
          <Nav
            className="me-auto"
            style={{
              display: "flex",
              alignItems: "center",
              paddingLeft: "45%",
              color: "white",
              padding: "30 0 30 0",
            }}
          >
            25 Khatoco, All Rights Reserved.
          </Nav>
        </Container>
      </Navbar>
    </>
  );
};

export default Footer;
