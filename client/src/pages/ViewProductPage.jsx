import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

const API_URL = "http://localhost:4001/products";

function ViewProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await axios.get(`${API_URL}/${productId}`);
        setProduct(response.data.data);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    getProduct();
  }, [productId]);

  return (
    <div>
      <h1>View Product Page</h1>
      {isLoading && <h2>Loading ...</h2>}
      {isError && <h2>Request failed</h2>}
      {product && (
        <div className="view-product-container">
          <img src={product.image} alt={product.name} width="350" height="350" />
          <div>
            <h2>{product.name}</h2>
            <h3>Price: {product.price}</h3>
            <p>{product.description}</p>
          </div>
        </div>
      )}
      <Link className="button-link" to="/">
        Back to Home
      </Link>
    </div>
  );
}

export default ViewProductPage;
