import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

function HomePage() {
  const [products, setProducts] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryId = params.get("category");

    const url = categoryId
      ? `http://localhost/e-commerce/public/api/products?category=${categoryId}`
      : `http://localhost/e-commerce/public/api/products`;

    axios
      .get(url)
      .then((response) => {
        if (response.data.status) {
          setProducts(response.data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, [location.search]);
  return (
    <div className="main-banner" id="top">
          <div className="container-fluid">
              <div className="row">

              {(() => {
                const renderedItems = [];
                
                for (let i = 0; i < products.length; i++) {
                    const category = products[i];
                    
                    if (i === 0 || i % 5 === 0) {
                    renderedItems.push(
                        <div className="col-lg-6" key={`main-${i}`}>
                        <div className="left-content">
                            <div className="thumb">
                            <div className="inner-content">
                                <h4>{category.product_name}</h4>
                                <Link to={`/product?product=${category.id}`} className="btn btn-success">Purchase Now!</Link>

                            </div>
                            <img 
                                src={`http://localhost/e-commerce/public/${category.image}`} className="category-image" 
                                alt={category.product_name} 
                                
                                />
                            </div>
                        </div>
                        </div>
                    );
                    } else if (i === 1 || i % 5 === 1) {
                    const rightContentItems = [];
                    for (let j = 0; j < 4 && i + j < products.length; j++) {
                        const subCategory = products[i + j];
                        rightContentItems.push(
                        <div className="col-lg-6" key={`sub-${i+j}`}>
                            <div className="right-first-image">
                            <div className="thumb">
                                <div className="inner-content">
                                <h4>{subCategory.product_name}</h4>
                                {/* <span>Best Clothes For {subCategory.product_name}</span> */}
                                </div>
                                <div className="hover-content">
                                <div className="inner">
                                    <h4>{subCategory.product_name}</h4>
                                    <p>{subCategory.product_description}</p>
                                    <div className="main-border-button">
                                    <Link to={`/product?product=${subCategory.id}`} className="btn btn-success">Purchase Now!</Link>
                                    </div>
                                </div>
                                </div>
                                <img 
                                    src={`http://localhost/e-commerce/public/${subCategory.image}`} 
                                    alt={subCategory.product_name} 
                                    style={{ maxHeight: '274px' }} 
                                    />
                            </div>
                            </div>
                        </div>
                        );
                    }
                    
                    // Wrap all right content items in container divs
                    renderedItems.push(
                        <div className="col-lg-6" key={`container-${i}`}>
                        <div className="right-content">
                            <div className="row">
                            {rightContentItems}
                            </div>
                        </div>
                        </div>
                    );
                    
                    // Skip the items we've already processed
                    i += 3; // This plus the loop increment makes i skip forward by 4
                    }
                }
                
                return renderedItems;
                })()}




                  
                  <div className="col-lg-6">
                      <div className="right-content">
                          <div className="row">
                              {/* <div className="col-lg-6">
                                  <div className="right-first-image">
                                      <div className="thumb">
                                          <div className="inner-content">
                                              <h4>Women</h4>
                                              <span>Best Clothes For Women</span>
                                          </div>
                                          <div className="hover-content">
                                              <div className="inner">
                                                  <h4>Women</h4>
                                                  <p>Lorem ipsum dolor sit amet, conservisii ctetur adipiscing elit incid.</p>
                                                  <div className="main-border-button">
                                                  <Link to="/product">Discover More</Link>
                                                  </div>
                                              </div>
                                          </div>
                                          <img src="/assets/images/baner-right-image-01.jpg"/>
                                      </div>
                                  </div>
                              </div> */}
                              {/* <div className="col-lg-6">
                                  <div className="right-first-image">
                                      <div className="thumb">
                                          <div className="inner-content">
                                              <h4>Men</h4>
                                              <span>Best Clothes For Men</span>
                                          </div>
                                          <div className="hover-content">
                                              <div className="inner">
                                                  <h4>Men</h4>
                                                  <p>Lorem ipsum dolor sit amet, conservisii ctetur adipiscing elit incid.</p>
                                                  <div className="main-border-button">
                                                      <a href="#">Discover More</a>
                                                  </div>
                                              </div>
                                          </div>
                                          <img src="/assets/images/baner-right-image-02.jpg"/>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-lg-6">
                                  <div className="right-first-image">
                                      <div className="thumb">
                                          <div className="inner-content">
                                              <h4>Kids</h4>
                                              <span>Best Clothes For Kids</span>
                                          </div>
                                          <div className="hover-content">
                                              <div className="inner">
                                                  <h4>Kids</h4>
                                                  <p>Lorem ipsum dolor sit amet, conservisii ctetur adipiscing elit incid.</p>
                                                  <div className="main-border-button">
                                                      <a href="#">Discover More</a>
                                                  </div>
                                              </div>
                                          </div>
                                          <img src="/assets/images/baner-right-image-03.jpg"/>
                                      </div>
                                  </div>
                              </div>
                              <div className="col-lg-6">
                                  <div className="right-first-image">
                                      <div className="thumb">
                                          <div className="inner-content">
                                              <h4>Accessories</h4>
                                              <span>Best Trend Accessories</span>
                                          </div>
                                          <div className="hover-content">
                                              <div className="inner">
                                                  <h4>Accessories</h4>
                                                  <p>Lorem ipsum dolor sit amet, conservisii ctetur adipiscing elit incid.</p>
                                                  <div className="main-border-button">
                                                      <a href="#">Discover More</a>
                                                  </div>
                                              </div>
                                          </div>
                                          <img src="/assets/images/baner-right-image-04.jpg"/>
                                      </div>
                                  </div>
                              </div> */}
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div> 
  );
}

export default HomePage;
