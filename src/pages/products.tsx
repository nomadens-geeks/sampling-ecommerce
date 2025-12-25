import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { store } from '../app/store'; 
import { useSelector, useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';
import { increment, decrement, incrementByAmount } from '../features/counterSlice';
import { Container, Row, Col, Pagination, Form, InputGroup } from 'react-bootstrap';
import { ProductCard } from '../components/ProductCard';
// import { Paginate } from '../components/Paginate';

const Products: React.FC = () => {
  // 1. Get the current count from Redux state
  const count = useSelector((state: store) => state.counter.value);
  
  // 2. Get the dispatch function to send actions
  const dispatch = useDispatch();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  // const [searchTerm, setSearchTerm] = useState(''); // New state for search

  const [inputValue, setInputValue] = useState(''); // Tracking keystrokes
  const [activeSearch, setActiveSearch] = useState(''); // Tracking actual search query

  const limit = 30;

  useEffect(() => {
    setLoading(true);
    const skip = currentPage * limit;
    
    const baseUrl = activeSearch 
      ? `https://dummyjson.com/products/search?q=${activeSearch}&` 
      : `https://dummyjson.com/products?`;

    fetch(`${baseUrl}limit=${limit}&skip=${skip}`)
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      });
  }, [currentPage, activeSearch]); 

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload
    setActiveSearch(inputValue);
    setCurrentPage(0); // Reset to first page of results
  };

  if (loading) return <p>Loading...</p>;

  const totalPages = data ? Math.ceil(data.total / limit) : 0;
  
  return (
     <Container className="py-5">
      {/*<h2 className="mb-4">Our Products</h2>*/}
      <Row className="align-items-center mb-4">
        <Col md={8}>
          <h2>Our Products ({data?.total || 0})</h2>
        </Col>
        <Col md={4}>
          {/* 4. Wrap in a Form to handle "Enter" key naturally */}
          <Form onSubmit={handleSearchSubmit}>
            <InputGroup>
              <Form.Control
                placeholder="Search products..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <Button variant="primary" type="submit">
                Search
              </Button>
            </InputGroup>
          </Form>
        </Col>
      </Row>
      <Row g={4}> {/* 'g-4' adds consistent spacing (gutters) between cards */}
        {data.products.map((item: any) => (
          <Col 
            key={item.id} 
            xs={12}   /* 1 card per row on mobile */
            sm={6}    /* 2 cards per row on tablets */
            lg={4}    /* 3 cards per row on small desktops */
            xl={3}    /* 4 cards per row on large monitors */
            className="mb-4"
          >
            <ProductCard 
              product={item} 
              onAddToCart={(p) => dispatch(increment())} 
            />
          </Col>
        ))}
      </Row>

      <Pagination className="justify-content-center">
        <Pagination.First onClick={() => setCurrentPage(0)} disabled={currentPage === 0} />
        <Pagination.Prev onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))} disabled={currentPage === 0} />
        
        {[...Array(totalPages)].map((_, i) => (
          <Pagination.Item 
            key={i} 
            active={i === currentPage} 
            onClick={() => setCurrentPage(i)} // 4. Simply update the state!
          >
            {i + 1}
          </Pagination.Item>
        )).slice(0, 10)} {/* Slicing just so we don't show 100 buttons */}

        <Pagination.Next onClick={() => setCurrentPage(prev => prev + 1)} disabled={currentPage >= totalPages - 1} />
        <Pagination.Last onClick={() => setCurrentPage(totalPages - 1)} disabled={currentPage >= totalPages - 1} />
      </Pagination>

    </Container>
  );
};

export default Products;