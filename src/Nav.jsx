import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function Nav() {
  const [searchValue, setSearchValue] = useState("");
  const [user] = useAuthState(auth);

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`You searched for: ${searchValue}`);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary" style={{ padding: '0.5rem 2rem' }}>
      <div className="container-fluid align-items-center" style={{ gap: '1rem' }}>
        
        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center" href="#" style={{ padding: 0 }}>
          <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em', color: '#222' }}>
              MUSCLEBLAZE<sup style={{ fontSize: '0.5em' }}>®</sup>
            </span>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="48" height="48" fill="white"/>
              <text x="4" y="38" fontFamily="Arial Black, Arial, sans-serif" fontWeight="bold" fontSize="32" fill="#222">M</text>
              <text x="22" y="38" fontFamily="Arial Black, Arial, sans-serif" fontWeight="bold" fontSize="32" fill="#FFC107">B</text>
            </svg>
          </span>
        </a>

        {/* Search Bar */}
        <form
          className="d-flex flex-grow-1 mx-3"
          style={{ maxWidth: "900px" }}
          role="search"
          onSubmit={handleSearch}
        >
          <div className="input-group w-100">
            <span
              className="input-group-text bg-light border-0"
              id="search-icon"
              style={{
                borderTopLeftRadius: "2rem",
                borderBottomLeftRadius: "2rem",
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="gray" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zm-5.242 1.106a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
              </svg>
            </span>
            <input
              className="form-control bg-light border-0"
              style={{
                borderTopRightRadius: "2rem",
                borderBottomRightRadius: "2rem",
              }}
              type="search"
              placeholder="Type a product name. e.g. Biozyme."
              aria-label="Search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <button className="btn btn-warning" type="submit">
              Search
            </button>
          </div>
        </form>

        {/* Icons */}
        <div className="d-flex align-items-center" style={{ gap: '1.5rem' }}>
          {/* Wishlist Icon */}
          <a href="#" className="text-dark">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 21C12 21 4 13.5 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.5 16 21 16 21H12Z"/>
            </svg>
          </a>
          {/* Wallet Icon */}
          <a href="#" className="text-dark">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="2" y="7" width="20" height="14" rx="2"/>
              <path d="M16 3H8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2z"/>
            </svg>
          </a>
          {/* Cart Icon with badge */}
          <a href="#" className="position-relative text-dark">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark" style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>0</span>
          </a>
        </div>

        {/* Auth Buttons */}
        {user ? (
          <button
            className="btn btn-danger ms-3"
            style={{ borderRadius: '0.5rem', padding: '0.5rem 1.5rem' }}
            onClick={() => signOut(auth)}
          >
            Logout
          </button>
        ) : (
          <a
            href="/login"
            className="btn btn-warning ms-3"
            style={{ color: '#222', fontWeight: 'bold', borderRadius: '0.5rem', padding: '0.5rem 1.5rem' }}
          >
            Login / Sign Up
          </a>
        )}

      </div>
    </nav>
  );
}

export default Nav;
