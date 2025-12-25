import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Badge, Spinner, ListGroup } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { increment } from '../features/counterSlice';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading product details...</p>
      </Container>
    );
  }

  if (!product) return <p>Product not found.</p>;

  return (
    <Container className="py-5">
      <Button variant="link" onClick={() => navigate(-1)} className="mb-4 p-0 text-decoration-none">
        &larr; Back to Products
      </Button>

      <Row>
        {/* Left Column: Product Images */}
        <Col md={6} className="mb-4">
          <div className="border rounded bg-light p-3">
            <img 
              src={product.thumbnail} 
              alt={product.title} 
              className="img-fluid rounded mx-auto d-block"
              style={{ maxHeight: '400px', objectFit: 'contain' }}
            />
          </div>
          <Row className="mt-3 g-2">
            {product.images?.map((img: string, idx: number) => (
              <Col xs={3} key={idx}>
                <img src={img} className="img-thumbnail" alt="preview" style={{ cursor: 'pointer' }} />
              </Col>
            ))}
          </Row>
        </Col>

        {/* Right Column: Product Info */}
        <Col md={6}>
          <Badge bg="secondary" className="mb-2 text-uppercase">{product.category}</Badge>
          <h1 className="display-5 fw-bold">{product.title}</h1>
          
          <div className="d-flex align-items-center mb-3">
            <span className="text-warning fs-4 me-2">★ {product.rating}</span>
            <span className="text-muted small">({product.stock} in stock)</span>
          </div>

          <h2 className="text-primary mb-4">${product.price}</h2>
          
          <p className="lead text-muted">{product.description}</p>

          <ListGroup variant="flush" className="mb-4">
            <ListGroup.Item><strong>Brand:</strong> {product.brand}</ListGroup.Item>
            <ListGroup.Item><strong>Weight:</strong> {product.weight}g</ListGroup.Item>
            <ListGroup.Item><strong>Warranty:</strong> {product.warrantyInformation}</ListGroup.Item>
          </ListGroup>

          <div className="d-grid gap-2 d-md-flex">
            <Button 
              variant="primary" 
              size="lg" 
              className="px-5 py-3"
              onClick={() => dispatch(increment())}
            >
              Add to Cart
            </Button>
            <Button variant="outline-secondary" size="lg" className="px-4">
              Add to Wishlist
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;