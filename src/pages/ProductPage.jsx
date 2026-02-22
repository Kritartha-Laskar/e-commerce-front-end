import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ProductPage() {
  const [product, setProduct] = useState({});
  const [quantity, setQuantity] = useState(1);
  const location = useLocation();
  const navigate = useNavigate();


  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const productId = params.get("product");

    const url = productId
      ? `http://localhost/e-commerce/public/api/sin-products?product=${productId}`
      : `http://localhost/e-commerce/public/api/sin-products`;

    axios
      .get(url)
      .then((response) => {
        if (response.data.status) {
          setProduct(response.data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, [location.search]);

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrement = () => {
    setQuantity(quantity + 1);
  };

  const handleChange = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 1) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    if (!product.id) return;
  
    const token = localStorage.getItem("authToken");

      axios.get("http://localhost/e-commerce/public/api/add-cart?product=1&quantity=1", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      .then((response) => {
        console.log(response);
        if (response.data.status) {
          alert("Product added to cart successfully!");
        } else {
          alert("Failed to add product to cart.");
        }
      })
      .catch((error) => {
        if (error.response && error.response.status === 401) {
          alert("Please login first.");
          navigate("/login");
        } else {
          alert("An error occurred while adding to cart.");
        }
      });
  };
  

  return (
    <div style={{ marginTop: '200px' }}>
      <section className="section" id="product">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="left-images">
                <img
                  src={`http://localhost/e-commerce/public/${product.image}`}
                  className="category-image"
                  alt={product.product_name}
                />
              </div>
            </div>
            <div className="col-lg-4">
              <div className="right-content">
                <h4>{product.product_name}</h4>
                <span className="price">Rs. {product.price}</span>
                <ul className="stars">
                  <li><i className="fa fa-star"></i></li>
                  <li><i className="fa fa-star"></i></li>
                  <li><i className="fa fa-star"></i></li>
                  <li><i className="fa fa-star"></i></li>
                  <li><i className="fa fa-star"></i></li>
                </ul>
                <span>{product.product_description}</span>

                <div className="quantity-content">
                  <div className="left-content">
                    <h6>No. of Orders</h6>
                  </div>
                  <div className="right-content">
                    <div className="quantity buttons_added">
                      <input type="button" value="-" className="minus" onClick={handleDecrement} />
                      <input
                        type="number"
                        step="1"
                        min="1"
                        name="quantity"
                        value={quantity}
                        title="Qty"
                        className="input-text qty text"
                        size="4"
                        onChange={handleChange}
                      />
                      <input type="button" value="+" className="plus" onClick={handleIncrement} />
                    </div>
                  </div>
                </div>

                <div className="total">
                  <h4>Total: Rs. {product.price ? product.price * quantity : 0}</h4>
                  <div className="main-border-button">
                    <button onClick={handleAddToCart} className="btn btn-primary">
                      Add To Cart
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductPage;
