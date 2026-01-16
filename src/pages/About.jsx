import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section className="page about">
      <h1>About This App</h1>
      <p>
        This demo application was created as part of an assignment to demonstrate React Router, parameterized routes, and a small multi-page app structure.
      </p>
      <p>
        It uses functional components, modular file structure, and simple CSS for styling. Feel free to extend it with API calls, protected routes, or improved UI frameworks.
      </p> <br /><br />
      <Link to="/" className="btn">
        Back to Home
      </Link>
    </section>
  );
}