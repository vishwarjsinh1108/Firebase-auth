// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./Nav";
import Cards from "./cards";
import Login from "./login";
import PrivateRoute from "./PrivateRoute";

function Home() {
  return (
    <>
      <Nav />
      <Cards />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
