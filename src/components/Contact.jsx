// Make sure to run: npm install @formspree/react
import React from "react";
import { Container, Form } from "react-bootstrap";
import { useForm, ValidationError } from "@formspree/react";

function Contact() {
  const [state, handleSubmit] = useForm("mrbawlww"); // Replace with your Formspree form ID
  if (state.succeeded) {
    return <p style={{ color: "green" }}>Message sent successfully!</p>;
  }
  return (
    <section id="contact" className="py-5 bg-light">
      <Container>
        <h2>Contact Me</h2>
        <form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label htmlFor="name">Name</Form.Label>
            <Form.Control id="name" type="text" name="name" required />
            <ValidationError prefix="Name" field="name" errors={state.errors} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label htmlFor="email">Email Address</Form.Label>
            <Form.Control id="email" type="email" name="email" required />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label htmlFor="message">Message</Form.Label>
            <Form.Control
              as="textarea"
              id="message"
              name="message"
              rows={3}
              required
            />
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </Form.Group>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={state.submitting}
            style={{ marginTop: "10px" }}
          >
            Send
          </button>
        </form>
      </Container>
    </section>
  );
}

export default Contact;
