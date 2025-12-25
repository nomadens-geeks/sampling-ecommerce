import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

interface ProductProps {
  product: any;
  onAddToCart: (product: any) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductProps) => {
  return (
    <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
      <Card className="h-100 shadow-sm border-0">
        {/* Aspect Ratio container keeps images uniform */}
        <div style={{ height: '200px', overflow: 'hidden' }}>
          <Card.Img 
            variant="top" 
            src={product.thumbnail} 
            style={{ objectFit: 'cover', height: '100%', width: '100%' }}
          />
        </div>
        
        <Card.Body className="d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <Card.Title className="fs-6 m-0">{product.title}</Card.Title>
            <Badge bg="success">${product.price}</Badge>
          </div>
          
          <Card.Text className="text-muted small flex-grow-1">
            {product.description.substring(0, 60)}...
          </Card.Text>

          <Button 
            variant="outline-primary" 
            className="w-100 mt-3"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </Button>
        </Card.Body>
      </Card>
    </Link>
  );
};

export default ProductCard;