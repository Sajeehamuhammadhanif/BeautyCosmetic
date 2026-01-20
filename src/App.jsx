import React, { useState, useRef, useEffect } from "react";
import "flowbite";
import "./App.css";
import logo from "./assets/logo.png";
import back from "./assets/back.png";
import lip from "./assets/lipstick.png";
import foundation from "./assets/foundations.png";
import skincare from "./assets/skincare.png";
import makeup from "./assets/makeupkit.png";
import perfumes from "./assets/Perfumes.png";
import nail from "./assets/nailpolish.jpg";
import hair from "./assets/haircare.jpg";
import brushes from "./assets/brushes.jpg";
import eye from "./assets/eye.jpg";
import mask from "./assets/mask.jpg";
import lipstick from "./assets/bella.png";
import foundations from "./assets/Foundation.png";
import eyeshadowkit from "./assets/eyekit.jpg";
import blush from "./assets/blush.jpg";
import polish from "./assets/brown-nail.jpg";
import glows from "./assets/beauty-glows.jpg";
import perfume from "./assets/perfume.jpg";
import brushe from "./assets/brushe.jpg";
import bestsaller from "./assets/best saller.jpg";
import best from "./assets/best.jpg";
import skin from "./assets/skin.jpg";
import Shine from "./assets/Shine.jpg";
import icon from "./assets/icon.png";
import icon2 from "./assets/icon 2.png";
import icon3 from "./assets/icon 3.png";
import Ganj from "./assets/owner.jpeg";
import sajeeha from "./assets/sajeeha.jpeg";

function App() {
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const sliderRef = useRef(null);
   const [isMenuOpen, setIsMenuOpen] = useState(false);


  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const categories = [
    { img: lip, name: "Lipsticks" },
    { img: foundation, name: "Foundation" },
    { img: skincare, name: "Skincare" },
    { img: makeup, name: "Makeup Kits" },
    { img: perfumes, name: "Perfumes" },
    { img: nail, name: "Nail Polish" },
    { img: hair, name: "Hair Care" },
    { img: brushes, name: "Brushes" },
    { img: eye, name: "Eye Makeup" },
    { img: mask, name: "Face Masks" },
  ];

  const products = [
    { id: "lipstick", name: "Bella Lipstick", price: 1800, img: lipstick },
    { id: "foundation", name: "Fitme Foundation", price: 4000, img: foundations },
    { id: "eyeshadow", name: "Eye Shadow Kit", price: 3000, img: eyeshadowkit },
    { id: "blush", name: "MAC Blush", price: 3999, img: blush },
    { id: "nailpolish", name: "H.M Nailpolish", price: 999, img: polish },
    { id: "gloss", name: "Rare Beauty Gloss", price: 1200, img: glows },
    { id: "perfume", name: "Channel Perfumes", price: 5000, img: perfume },
    { id: "brushes", name: "Makeup Brushes", price: 2699, img: brushe }
  ];

  // Add to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        return [...prev, { ...product, qty: 1 }];
      }
    });
  };

  // Increase quantity
  const increaseQty = (id) => {
    setCart(cart.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item));
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCart(cart.map(item => item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item));
  };

  // Remove item
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Total price
  const totalAmount = cart.reduce((total, item) => total + item.price * item.qty, 0);

  // Manual category scroll
  const scrollCategory = (direction) => {
    const slider = sliderRef.current;
    const cardWidth = slider.firstChild.offsetWidth + 16;
    slider.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth"
    });
  };

  // Search
  const handleSearch = (e) => {
    e.preventDefault();
    const result = products.find((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (result) setSelectedProduct(result);
    setSearchTerm("");
    setShowSearch(false);
  };

  // Slider auto-scroll
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    let scrollPos = 0;
    const speed = 1;

    const autoScroll = () => {
      scrollPos += speed;
      const originalWidth = slider.scrollWidth / 2;
      if (scrollPos >= originalWidth) scrollPos = 0;
      slider.scrollLeft = scrollPos;
      requestAnimationFrame(autoScroll);
    };

    const images = slider.querySelectorAll("img");
    let loadedCount = 0;

    images.forEach((img) => {
      if (img.complete) loadedCount++;
      else img.onload = () => {
        loadedCount++;
        if (loadedCount === images.length) requestAnimationFrame(autoScroll);
      };
    });

    if (loadedCount === images.length) requestAnimationFrame(autoScroll);
  }, []);

  return (
    <div>
     <nav className="bg-black fixed w-full z-20 top-0 left-0 border-b border-gray-700">
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto px-4 py-3">
    
    {/* Logo */}
    <a href="#home" className="flex items-center">
      <img src={logo} className="h-11" alt="Logo" />
      <h1 className="text-white text-xl ml-2 font-bold">
        <span className="text-[burlywood]">B</span>eauty
        <span className="text-[burlywood]">C</span>osmetics
      </h1>
    </a>

    {/* Hamburger button for mobile */}
    <button
      className="md:hidden text-white text-2xl"
      onClick={() => setIsMenuOpen(!isMenuOpen)}
    >
      <i className="fa-solid fa-bars"></i>
    </button>

    {/* Menu Items */}
    <div className={`w-full md:w-auto md:flex md:items-center md:space-x-6 transition-all duration-300 ${isMenuOpen ? 'block' : 'hidden'} md:block`}>
      <a href="#home" className="block mt-2 md:mt-0 hover:text-[burlywood] transition">Home</a>
      <a href="#categories" className="block mt-2 md:mt-0 hover:text-[burlywood] transition">Categories</a>
      <a href="#Products" className="block mt-2 md:mt-0 hover:text-[burlywood] transition">Products</a>
      <a href="#about" className="block mt-2 md:mt-0 hover:text-[burlywood] transition">Aboutus</a>
      <a href="#feedback" className="block mt-2 md:mt-0 hover:text-[burlywood] transition">Feedback</a>
      <a href="#contact" className="block mt-2 md:mt-0 hover:text-[burlywood] transition">Owners</a>
    </div>

    {/* Search + Cart + User */}
    <div className="flex items-center space-x-5 text-white">
      {/* Search */}
      <div className="relative">
        <button onClick={() => setShowSearch(!showSearch)} className="hover:text-[burlywood] transition text-xl">
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
        {showSearch && (
          <form onSubmit={handleSearch} className="absolute right-0 mt-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="px-3 py-1 rounded bg-black text-white border border-[burlywood] text-sm w-40"
              autoFocus
            />
          </form>
        )}
      </div>

      {/* Cart */}
      <button onClick={openCart} className="relative hover:text-[burlywood] transition text-xl">
        <i className="fa-solid fa-cart-shopping"></i>
        <span className="absolute -top-2 -right-3 bg-[burlywood] text-black text-xs rounded-full px-2">{cart.length}</span>
      </button>
            <a href="./login.html" className="hover:text-[burlywood] transition text-xl">
              <i className="fa-regular fa-user"></i>
            </a>
          </div>
        </div>
      </nav>


{selectedProduct && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
    
    {/* Modal box */}
    <div className="bg-black text-white border border-[burlywood] rounded-lg p-6 w-[90%] max-w-md relative animate-fadeIn">
      
      {/* Close button */}
      <button
        onClick={() => setSelectedProduct(null)}
        className="absolute top-3 right-3 text-[burlywood] text-2xl"
      >
        &times;
      </button>

      <img
        src={selectedProduct.img}
        alt={selectedProduct.name}
        className="w-40 mx-auto mb-4 rounded"
      />

      <h3 className="text-xl font-bold text-[burlywood] text-center">
        {selectedProduct.name}
      </h3>

      <p className="text-center mt-2">
        Price: Rs. {selectedProduct.price}
      </p>

      <button
        onClick={() => addToCart(selectedProduct)}
        className="mt-4 w-full bg-[burlywood] text-black py-2 rounded font-semibold"
      >
        Add to Cart
      </button>

    </div>
  </div>
)}


      {/* HERO */}
      <section id="home" className="relative h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: `url(${back})` }}>
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-[burlywood] mb-4">Discover Your True Beauty</h1>
          <p className="text-white text-lg mb-6 max-w-xl mx-auto">
            Premium quality cosmetics to enhance your beauty and confidence. Shine bright with G&S BeautyCosmetics collection.
          </p>
          <div className="space-x-4">
            <button className="bg-[burlywood] text-black px-6 py-3 rounded font-semibold hover:bg-white transition">
              <a href="#Best">Shop Now</a>
            </button>
            <button className="border border-[burlywood] text-[burlywood] px-6 py-3 rounded hover:bg-[burlywood] hover:text-black transition">
              <a href="#Products">View Products</a>
            </button>
          </div>
        </div>
      </section>

      {/* CART PANEL */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 transition-transform duration-300 ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-4 bg-black text-white flex justify-between items-center">
          <h2 className="text-lg font-bold text-[burlywood]">Your Cart</h2>
          <button onClick={closeCart} className="text-xl">&times;</button>
        </div>

        <div className="p-4 space-y-3 overflow-y-auto h-[70vh]">
          {cart.length === 0 && <p className="text-center text-gray-500">Your cart is empty.</p>}
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center bg-[#111] p-2 rounded text-white">
              <div>
                <h4 className="font-bold text-[burlywood]">{item.name}</h4>
                <p>Rs.{item.price} x {item.qty} = Rs.{item.price * item.qty}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => decreaseQty(item.id)} className="px-2 bg-[burlywood] text-black rounded font-bold">-</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item.id)} className="px-2 bg-[burlywood] text-black rounded font-bold">+</button>
                <button onClick={() => removeItem(item.id)} className="ml-2 text-red-500 font-bold">&times;</button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t">
          <h3 className="font-bold text-[burlywood]">Total: Rs {totalAmount}</h3>
          <button className="w-full bg-black text-[burlywood] py-2 mt-3 rounded font-semibold">Checkout</button>
        </div>
      </div>

      {/* CATEGORY SLIDER */}
      <section id="categories" className="py-12 bg-black">
        <h2 className="text-center text-3xl font-bold text-[burlywood] mb-8">Our Categories</h2>
        <div className="relative max-w-6xl mx-auto">
          <button className="absolute left-0 top-1/2 -translate-y-1/2 bg-transparent text-black px-3 py-2 rounded-full z-10" onClick={() => scrollCategory("left")}></button>
          <div ref={sliderRef} className="flex gap-4 overflow-hidden px-4">
            {[...categories, ...categories].map((cat, i) => (
              <div key={i} className="flex-shrink-0 min-w-[180px] md:min-w-[200px] text-center bg-[#111] rounded-lg p-3 hover:scale-105 transition-transform">
                <img src={cat.img} alt={cat.name} className="w-32 md:w-40 h-32 md:h-40 object-cover mx-auto rounded-full" />
                <p className="mt-2 font-bold text-[burlywood]">{cat.name}</p>
              </div>
            ))}
          </div>
          <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-transparent text-black px-3 py-2 rounded-full z-10" onClick={() => scrollCategory("right")}></button>
        </div>
      </section>

      {/* Products */}
      <section id="Products" className="products section">
  <h2 className="section-title">Our Products</h2>

  <div className="product-container">
    {products.map((p) => (
      <article key={p.id} className="product-card">
        <div className="product-media">
          <img src={p.img} alt={p.name} />
        </div>

        <h3>{p.name}</h3>

        <div className="price-row">
          <span className="price">Rs.{p.price}</span>
          <button
            className="btn add-to-cart"
            onClick={() => addToCart(p)}
          >
            Add to Cart
          </button>
        </div>
      </article>
    ))}
  </div>
</section>

  <section className="text-gray-600 body-font">
  <div className="container px-5 py-24 mx-auto">
    <h3 id="Best" className="text-3xl font-bold text-[burlywood] mb-12 text-center">Best Seller</h3>
    <div className="flex flex-wrap -m-4">
      {/* Item 1 */}
      <div className="p-4 md:w-1/3">
        <div className="h-full border-2 border-opacity-60 rounded-lg overflow-hidden bg-[#111] text-[burlywood] transform transition duration-500 hover:scale-105 hover:shadow-2xl">
          <img
            className="lg:h-80 md:h-36 w-full object-cover object-center transition-transform duration-500 hover:scale-110"
            src={bestsaller}
            alt="blog"
          />
          <div className="p-6">
            <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">PERFUME</h2>
            <h1 className="title-font text-lg font-medium text-[burlywood] mb-3">COCO Chanel</h1>
            <p className="leading-relaxed mb-3">Bold, Oriental-ambery scents embodying Gabrielle Chanel's complex personality, using top, middle, base notes and categories like Woody, Fresh (Citrus, Aquatic, Green), with adjectives like sweet, spicy, fresh, musky.</p>
            <div className="flex items-center flex-wrap">
              <span className="text-gray-400 mr-3 inline-flex items-center lg:ml-auto md:ml-0 ml-auto leading-none text-sm pr-3 py-1 border-r-2 border-gray-200">
                <svg className="w-4 h-4 mr-1" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>1.2K
              </span>
              <span className="text-gray-400 inline-flex items-center leading-none text-sm">
                <svg className="w-4 h-4 mr-1" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                </svg>6
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Item 2 */}
      <div className="p-4 md:w-1/3">
        <div className="h-full border-2 border-opacity-60 rounded-lg overflow-hidden bg-[#111] text-[burlywood] transform transition duration-500 hover:scale-105 hover:shadow-2xl">
          <img
            className="lg:h-80 md:h-36 w-full object-cover object-center transition-transform duration-500 hover:scale-110"
            src={best}
            alt="blog"
          />
          <div className="p-6">
            <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">MAKEUP TOOLS</h2>
            <h1 className="title-font text-lg font-medium text-[burlywood] mb-3">Makeup Brushes</h1>
            <p className="leading-relaxed mb-3">A versatile tool with bristles, filaments, or wires attached to a handle, used for cleaning, grooming, painting, or polishing.</p>
            <div className="flex items-center flex-wrap">
              <span className="text-gray-400 mr-3 inline-flex items-center lg:ml-auto md:ml-0 ml-auto leading-none text-sm pr-3 py-1 border-r-2 border-gray-200">
                <svg className="w-4 h-4 mr-1" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>1.2K
              </span>
              <span className="text-gray-400 inline-flex items-center leading-none text-sm">
                <svg className="w-4 h-4 mr-1" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                </svg>6
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Item 3 */}
      <div className="p-4 md:w-1/3">
        <div className="h-full border-2 border-opacity-60 rounded-lg overflow-hidden bg-[#111] text-[burlywood] transform transition duration-500 hover:scale-105 hover:shadow-2xl">
          <img
            className="lg:h-80 md:h-36 w-full object-cover object-center transition-transform duration-500 hover:scale-110"
            src={skin}
            alt="blog"
          />
          <div className="p-6">
            <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">SKINCARE</h2>
            <h1 className="title-font text-lg font-medium text-[burlywood] mb-3">Korean Skincare</h1>
            <p className="leading-relaxed mb-3">Maintain skin health with cleansing, moisturizing, and sun protection for glowing, healthy skin.</p>
            <div className="flex items-center flex-wrap">
              <span className="text-gray-400 mr-3 inline-flex items-center lg:ml-auto md:ml-0 ml-auto leading-none text-sm pr-3 py-1 border-r-2 border-gray-200">
                <svg className="w-4 h-4 mr-1" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>1.2K
              </span>
              <span className="text-gray-400 inline-flex items-center leading-none text-sm">
                <svg className="w-4 h-4 mr-1" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                </svg>6
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="about" className="about-section">
  <div className="about-container fade-in">

    <div className="about-image">
      <img src={Shine} alt="About BeautyStudio"/>
    </div>

    <div className="about-content">
      <h2>Who We Are</h2>

      <p>
        At beautycosmetic, we believe that true beauty begins with confidence.  
        Our carefully crafted cosmetics and skincare products are designed  
        to enhance your natural glow and empower your everyday look.
      </p>

      <p>
        Combining premium ingredients with modern innovation, we deliver  
        high-quality beauty solutions that suit every skin type.  
        Your beauty journey deserves nothing but the best.
      </p>

      <p className="about-features">
        Cruelty-Free · Premium Quality · Skin Friendly · Trusted Worldwide
      </p>

      <a href="#home">
        <button className="about-btn">Explore More</button>
      </a>
    </div>
  </div>
</section>
{/* <!-- feedback --> */}
<section className="text-gray-600 body-font relative bg-black py-16">
  <div id="feedback">
  <div className="container px-5 mx-auto flex sm:flex-nowrap flex-wrap">

    {/* <!-- MAP AREA (Same Old Size) --> */}
    <div className="lg:w-2/3 md:w-1/2 w-full bg-gray-800 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative">

      <iframe
        width="100%"
        height="100%"
        className="absolute inset-0"
        frameBorder="0"
        title="map"
        scrolling="no"
        src="https://maps.google.com/maps?q=Karachi%20Pakistan&output=embed"
        >
      </iframe>

      <div className="bg-black bg-opacity-80 relative flex flex-wrap py-6 rounded shadow-md w-full">

        <div className="lg:w-1/2 px-6">
          <h2 className="title-font font-semibold text-[burlywood] tracking-widest text-xs">
            ADDRESS
          </h2>
          <p className="mt-1 text-gray-300">
            Karachi, Pakistan – Main Business Area
          </p>
        </div>

        <div className="lg:w-1/2 px-6 mt-4 lg:mt-0">
          <h2 className="title-font font-semibold text-[burlywood] tracking-widest text-xs">
            EMAIL
          </h2>
          <p className="text-gray-300">info@beautycosmetic.com</p>

          <h2 className="title-font font-semibold text-[burlywood] tracking-widest text-xs mt-4">
            PHONE
          </h2>
          <p className="text-gray-300">+92 300 1234567</p>
        </div>

      </div>
    </div>

    {/* <!-- FEEDBACK FORM (OLD STYLE RIGHT SIDE) --> */}
    <div className="lg:w-1/3 md:w-1/2 w-full bg-black border border-gray-700 flex flex-col md:ml-auto p-6 rounded-lg mt-8 md:mt-0">

      <h2 className="text-[burlywood] text-lg mb-1 font-medium title-font">
        Feedback
      </h2>

      <p className="leading-relaxed mb-5 text-gray-400">
        Share your thoughts with us – we value your feedback.
      </p>

      <div className="relative mb-4">
        <label className="leading-7 text-sm text-gray-300">Name</label>
        <input
          type="text"
          className="w-full bg-gray-900 rounded border border-gray-700 focus:border-[burlywood] focus:ring-2 focus:ring-yellow-200 text-white py-1 px-3 outline-none"
          placeholder="Your Name"
        />
      </div>

      <div className="relative mb-4">
        <label className="leading-7 text-sm text-gray-300">Email</label>
        <input
          type="email"
          className="w-full bg-gray-900 rounded border border-gray-700 focus:border-[burlywood] focus:ring-2 focus:ring-yellow-200 text-white py-1 px-3 outline-none"
          placeholder="Your Email"
        />
      </div>

      <div className="relative mb-4">
        <label className="leading-7 text-sm text-gray-300">Message</label>
        <textarea
          className="w-full bg-gray-900 rounded border border-gray-700 focus:border-[burlywood] focus:ring-2 focus:ring-yellow-200 text-white h-32 py-1 px-3 outline-none resize-none"
          placeholder="Write your message..."
        ></textarea>
      </div>

      <button className="text-black bg-[burlywood] border-0 py-2 px-6 hover:bg-white rounded text-lg transition">
        Send Feedback
      </button>

      <p className="text-xs text-gray-500 mt-3">
        Your feedback helps us improve our services.
      </p>

    </div>
  </div>
  </div>
</section>

<section id="feedback"className="text-gray-600 body-font py-12 bg-black">
  <div className="container px-5 mx-auto">
    <h2 className="text-3xl md:text-4xl font-bold text-[burlywood] text-center mb-12">
      What Our Customers Say
    </h2>

    <div className="flex flex-wrap -m-4 justify-center">
      {/* Testimonial 1 */}
      <div className="lg:w-1/4 md:w-1/2 w-full p-4">
        <div className="h-full bg-[#111] p-6 rounded-xl text-center transform transition hover:scale-105 hover:shadow-2xl animate-fadeIn">
          <img
            alt="testimonial"
            className="w-20 h-20 mb-4 object-cover object-center rounded-full inline-block border-2 border-[burlywood]"
            src={icon} // anime/cosmetic avatar
          />
          <p className="leading-relaxed text-sm text-gray-300">
            "G&S BeautyCosmetic ki skincare products ne meri skin ko glowing aur healthy banaya. Makeup ki quality top-notch hai aur delivery super fast!"
          </p>
          <span className="inline-block h-1 w-10 rounded bg-[burlywood] mt-4 mb-2"></span>
          <h2 className="text-[burlywood] font-semibold tracking-wide text-sm">MAYA LUNA</h2>
          <p className="text-gray-400 text-xs">Makeup Enthusiast</p>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="lg:w-1/4 md:w-1/2 w-full p-4">
        <div className="h-full bg-[#111] p-6 rounded-xl text-center transform transition hover:scale-105 hover:shadow-2xl animate-fadeIn delay-100">
          <img
            alt="testimonial"
            className="w-20 h-20 mb-4 object-cover object-center rounded-full inline-block border-2 border-[burlywood]"
            src={icon2}
          />
          <p className="leading-relaxed text-sm text-gray-300">
            "Perfumes aur lipsticks ki variety amazing hai. Service friendly aur website easy to navigate. Highly recommend for beauty lovers!"
          </p>
          <span className="inline-block h-1 w-10 rounded bg-[burlywood] mt-4 mb-2"></span>
          <h2 className="text-[burlywood] font-semibold tracking-wide text-sm">ARYA SKY</h2>
          <p className="text-gray-400 text-xs">Cosmetics Reviewer</p>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="lg:w-1/4 md:w-1/2 w-full p-4">
        <div className="h-full bg-[#111] p-6 rounded-xl text-center transform transition hover:scale-105 hover:shadow-2xl animate-fadeIn delay-200">
          <img
            alt="testimonial"
            className="w-20 h-20 mb-4 object-cover object-center rounded-full inline-block border-2 border-[burlywood]"
            src={icon3}
          />
          <p className="leading-relaxed text-sm text-gray-300">
            "Makeup brushes aur foundation ne mere look ko professional touch diya. High quality aur long-lasting products!"
          </p>
          <span className="inline-block h-1 w-10 rounded bg-[burlywood] mt-4 mb-2"></span>
          <h2 className="text-[burlywood] font-semibold tracking-wide text-sm">LUNA MINT</h2>
          <p className="text-gray-400 text-xs">Professional Makeup Artist</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="contact" className="py-20 bg-black text-center">
  <div className="container mx-auto px-5">
    {/* Heading */}
    <p className="text-[burlywood] uppercase text-sm mb-2 tracking-widest">Meet Our Founders</p>
    <h2 className="text-4xl md:text-5xl font-bold mb-12 text-[burlywood]">
      Specialists With Many Years <br /> Of Experience
    </h2>

    {/* Owners */}
    <div className="flex flex-col md:flex-row justify-center items-center gap-16">
      
      {/* Owner 1 */}
      <div className="flex flex-col items-center max-w-xs group">
        <img
          src={Ganj} // replace with your image import
          alt="Owner 1"
          className="w-64 h-80 object-cover rounded-3xl border-4 border-[burlywood] mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300"
        />
        <h3 className="text-2xl font-semibold text-[burlywood] mt-2">Ms.Ganj Khatoon Ali</h3>
        <p className="text-gray-300">Founder</p>
      </div>

      {/* Owner 2 */}
      <div className="flex flex-col items-center max-w-xs group">
        <img
          src={sajeeha} // replace with your image import
          alt="Owner 2"
          className="w-64 h-80 object-cover rounded-3xl border-4 border-[burlywood] mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300"
        />
        <h3 className="text-2xl font-semibold text-[burlywood] mt-2">Ms.Sajeeha Hanif</h3>
        <p className="text-gray-300">Founder</p>
      </div>

    </div>
  </div>
</section>


  <footer>
    <div className="footer-top">
      <div className="footer-col">
        <h4>G&S Beauty Cosmetics</h4>
        <p>Short tagline or address. High quality beauty & skincare.</p>
      </div>

      <div className="footer-col">
        <h4>Quick Links</h4>
        <ul>
           <li><a href="#home">Home</a></li>
           <li><a href="#categories">Categories</a></li>
          <li><a href="#Products">Products</a></li>
          <li><a href="#about">Aboutus</a></li>
          <li><a href="#feedback">Feedback</a></li>
          
        </ul>
      </div>

      <div className="footer-col">
        <h4>Newsletter</h4>
        <p>Subscribe for offers</p>
        <form id="newsletterForm">
          <input type="email" placeholder="Your email" required />
          <button className="btn" type="submit">Subscribe</button>
        </form>
      </div>
    </div>

    <div className="footer-bottom">
      <p>&copy;G&S Beauty Cosmetics — All rights reserved</p>
    </div>
  </footer>

    </div>
  );
}

export default App;
