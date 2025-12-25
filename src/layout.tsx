import React from 'react';
import { Navbar, Nav, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const Layout = ({ children }) => {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar at the Top */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand href="#home">MyBrand</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="/">Home</Nav.Link>
              <Nav.Link href="/products">Products</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content Area */}
      <main className="flex-grow-1 py-4">
        <Container>
          <Row>
            <Col>
              {children}
            </Col>
          </Row>
        </Container>
      </main>

      {/* Footer */}
      <footer className="py-3 bg-light border-top">
        <Container className="text-center">
          <span className="text-muted">© 2024 My Company, Inc</span>
        </Container>
      </footer>
    </div>
  );
};

export default Layout;