import React from "react";
import { Container, Button } from "react-bootstrap";
import profile from "../assets/sagar.jpg";
import { FaGithubSquare } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";

const Hero = () => {
  return (
    <section id="home" className="d-flex align-items-center hero-section mt-5 py-5">
      <Container className="text-center ">
        <img
          src={profile}
          alt="Profile"
          className="rounded-circle mb-3"
          width="150"
        />
        <main className="d-flex justify-content-center gap-3 mb-3">
         <a href="https://github.com/sagaradreddy"><FaGithubSquare size={30} color="black" /></a>
         <a href="https://www.linkedin.com/in/sagar-reddy-371038257/"><CiLinkedin size={30} color="black" /></a>
        </main>
   
        <h1>Hello, I'm Sagar 👋</h1>
        <h4>Frontend Developer</h4>
        <p>Skilled in HTML, CSS, JavaScript, and React</p>
        <Button variant="primary" href="#contact">
          Contact Me
        </Button>
      </Container>
    </section>
  );
};

export default Hero;
