import { useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { Await, useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [validated, setValidated] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
    } else {
      alert("Contact submitted successfully!");
      const res = await fetch("http://localhost:5001/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
        }),
      });
      const data = await res.json();
      console.log(data);
    }
  };

  return (
    <>
      <Container>
        <Form
          style={{ marginLeft: "10%", marginRight: "10%" }}
          noValidate
          validated={validated}
          onSubmit={handleSubmit}
        >
          <h1>Contact Us</h1>
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Name</Form.Label>
            <Form.Control
              required
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
            <Form.Control.Feedback type="invalid">
              Please choose a username.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              required
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
            <Form.Control.Feedback type="invalid">
              Please choose a username.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group
            className="mb-3"
            controlId="formBasicMessage"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
            }}
          >
            <Form.Label>Message</Form.Label>
            <Form.Control
              required
              as="textarea"
              row={3}
              placeholder="Enter your message"
            />
            <Form.Control.Feedback type="invalid">
              Please choose a username.
            </Form.Control.Feedback>
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            style={{ marginRight: "5px" }}
          >
            Submit
          </Button>
          <Button variant="secondary" onClick={() => navigate("/HomePage")}>
            Back
          </Button>
        </Form>
      </Container>
    </>
  );
};

export default Contact;
