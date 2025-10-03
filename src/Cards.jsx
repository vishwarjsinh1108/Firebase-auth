import React, { useState } from "react";
import "./cards.css";

const muscleBlazeProducts = [
  {
    id: 1,
    name: "MuscleBlaze Whey Protein 1kg",
    price: "1999",
    rating: "4.5",
    comments: [
      "Best protein powder, dissolves easily!",
      "Tastes great with milk.",
      "Gives good recovery after workout."
    ],
    img: "https://img4.hkrtcdn.com/35591/prd_3559023-MuscleBlaze-Biozyme-IsoZero-4.4-lb-Low-Carb-Ice-Cream-Chocolate_o.jpg"
  },
  {
    id: 2,
    name: "MuscleBlaze Creatine Monohydrate 250g",
    price: "899",
    rating: "3.5",
    comments: [
      "Good strength boost in gym.",
      "Pure creatine, no fillers.",
      "Must buy for serious lifters."
    ],
    img: "https://img8.hkrtcdn.com/36006/prd_3600547-MuscleBlaze-Biozyme-Gold-100-Whey-2.2-lb-Double-Rich-Chocolate_o.jpg"
  },
  {
    id: 3,
    name: "MuscleBlaze Mass Gainer XXL 3kg",
    price: "2999",
    rating: "5+",
    comments: [
      "Helped me gain weight quickly.",
      "Tastes good, easy to digest.",
      "Value for money."
    ],
    img: "https://img8.hkrtcdn.com/36006/prd_3600547-MuscleBlaze-Biozyme-Gold-100-Whey-2.2-lb-Double-Rich-Chocolate_o.jpg"
  },
  {
    id: 4,
    name: "MuscleBlaze Pre-Workout 300g",
    price: "1399",
    rating: "2.2",
    comments: [
      "Crazy energy & focus in gym!",
      "Strong caffeine kick.",
      "Mixes well, tastes okay."
    ],
    img: "https://img8.hkrtcdn.com/38823/prd_3882277-MuscleBlaze-Pre-Workout-WrathX-0.74-lb-Mango-Mayhem_o.jpg"
  },
  {
    id: 5,
    name: "MuscleBlaze BCAA Gold 450g",
    price: "2499",
    rating: "4.4",
    comments: [
      "Reduces muscle soreness.",
      "Helps with faster recovery.",
      "Lemon flavor is awesome!"
    ],
    img: "https://img8.hkrtcdn.com/32450/pck_3244977_o.jpg"
  },
  {
    id: 6,
    name: "MuscleBlaze Whey Gold 1kg",
    price: "2499",
    rating: "4.7",
    comments: [
      "One of the purest proteins.",
      "Great for lean muscle gain.",
      "Tastes good with water too."
    ],
    img: "https://img6.hkrtcdn.com/39867/pck_3986685_o.jpg"
  },
  {
    id: 7,
    name: "MuscleBlaze Raw Whey 1kg",
    price: "1799",
    rating: "3.5",
    comments: [
      "Unflavored, great for custom shakes.",
      "Mixes okay, good quality.",
      "Budget-friendly pure whey."
    ],
    img: "https://img8.hkrtcdn.com/39964/prd_3996397-MuscleBlaze-Creatine-Monohydrate-CreAMP-0.55-lb-Unflavoured_o.jpg"
  },
  {
    id: 8,
    name: "MuscleBlaze Peanut Butter 1kg",
    price: "449",
    rating: "1.6",
    comments: [
      "Tasty & healthy protein snack.",
      "Good for bulking.",
      "No added sugar, great quality."
    ],
    img: "https://img2.hkrtcdn.com/30239/pck_3023841_o.jpg"
  },
  {
    id: 9,
    name: "MuscleBlaze Fish Oil Omega 3 1000mg",
    price: "699",
    rating: "2",
    comments: [
      "Good for joint & heart health.",
      "No aftertaste, good quality.",
      "Great value for money."
    ],
    img: "https://img10.hkrtcdn.com/35831/pck_3583049_o.jpg"
  },
  {
    id: 10,
    name: "MuscleBlaze Multivitamin 60 Tablets",
    price: "549",
    rating: "3",
    comments: [
      "Boosts energy & immunity.",
      "Perfect for gym-goers.",
      "Affordable and effective."
    ],
    img: "https://img8.hkrtcdn.com/39295/pck_3929447_o.jpg"
  }
];

const products = [...muscleBlazeProducts, ...muscleBlazeProducts.slice(0, 2)];

function Cards() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAddToCart = (product) => {
    console.log(`Added to cart: ${product.name}`);
    alert(`${product.name} added to cart!`);
  };

  const handleSeeAll = (product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  // ✅ Function to display stars instead of numbers
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <>
        {"★".repeat(fullStars)}
        {halfStar && "☆"} {/* You can replace with ⯪ or half-star image */}
        {"☆".repeat(emptyStars)}
      </>
    );
  };

  return (
    <div className="cards-container">
      {products.map((product, index) => (
        <div key={index} className="card">
          <img src={product.img} alt={product.name} className="card-img" />
          <h3 className="card-title">{product.name}</h3>
          <p className="card-price">₹{product.price}</p>
          <p className="card-rating">{renderStars(product.rating)}</p>
          <div className="card-buttons">
            <button
              className="add-to-cart"
              onClick={() => handleAddToCart(product)}
            >
              Add to Cart
            </button>
            <button className="see-all" onClick={() => handleSeeAll(product)}>
              See All
            </button>
          </div>
        </div>
      ))}

      {selectedProduct && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeModal}>
              &times;
            </span>
            <h2>{selectedProduct.name}</h2>
            <p className="modal-rating">{renderStars(selectedProduct.rating)}</p>
            <h4>Comments:</h4>
            <ul>
              {selectedProduct.comments.map((comment, i) => (
                <li key={i}>{comment}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cards;
