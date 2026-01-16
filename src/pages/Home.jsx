import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="page home">
      <h1>Welcome to the Multi-Page React App</h1>
      <p>
        This small demo shows how to use React Router to build a multi-page application with parameterized routes.
      </p>
        <br /><br />
       <h3>Explore the Users and our About page in the Navigation bar</h3>
    </section>
  );
}