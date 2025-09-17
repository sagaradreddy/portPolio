import React from "react";
import { Container } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="w-100 bg-dark text-white text-center py-3">
      <Container>
        <p>© {new Date().getFullYear()} Sagar | Frontend Developer</p>
      </Container>
    </footer>
  );
};

export default Footer;
