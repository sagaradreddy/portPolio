import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import project1 from "../assets/chat.png";
import project2 from "../assets/e-shop.png";
import project3 from "../assets/expence-manager.png";

const Projects = () => {
  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="mb-4">Projects</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4">
              <Card.Img variant="top" height={300} src={project1} />
              <Card.Body>
                <Card.Title>RealTimeChatApp</Card.Title>

                <Card.Text>
                  A real-time chat application built with React, tailwind css, nodejs, express js, mongodb and socket.io.
                </Card.Text>
                <a href="https://realtimechatapp-frontend-ipfu.onrender.com/login">
                  <Button variant="primary">View</Button>
                </a>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="mb-4">
              <Card.Img variant="top" height={300} src={project2} />
              <Card.Body>
                <Card.Title>E-Shop</Card.Title>

                <Card.Text>
                  An e-commerce application built with React , bootstrap.
                </Card.Text>
                <a href="https://e-shop-theta-dusky.vercel.app/">
                  <Button variant="primary">View</Button>
                </a>
              </Card.Body>
            </Card>
          </Col>
            <Col md={4}>
            <Card className="mb-4">
              <Card.Img variant="top" height={300} src={project3} />
              <Card.Body>
                <Card.Title>ExpenseManager</Card.Title>

                <Card.Text>
                  A expense management application built with React.
                </Card.Text>
                <a href="https://expense-manager-sable.vercel.app/">
                  <Button variant="primary">View</Button>
                </a>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Projects;
