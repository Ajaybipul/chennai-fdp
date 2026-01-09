import { Routes, Route , useNavigate} from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Product from "./components/Product";

import Time from "./components/Time";
import ProductCards from "./components/Products";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import PrivateRoute from "./pages/PrivateRoute";
export default function App() {


 





  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/products/:id" element={  <Product />} />
        <Route path="/time" element={<Time />} />
        
       <Route path ="/products" element={<PrivateRoute>  <ProductCards />  </PrivateRoute>}  />
      
      </Routes>
    </>
  );
}
