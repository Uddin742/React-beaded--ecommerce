import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from './Header.jsx';
import FrontPage from './Frontpage.jsx';
import BestSeller from './BestSeller.jsx';
import TopCat from './TopCat.jsx';
import FeatProd from './FeatProd.jsx';
import About from './About.jsx';
import Footer from './Footer.jsx';
import Shop from './Shop.jsx';
import Product_detail from './Product_detail.jsx';
import Login from './Login.jsx';
import SignUp from './SignUp.jsx';
import ForgotPass from './ForgotPass.jsx';
import Profile from './Profile.jsx';
import Checkout from './Checkout.jsx';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Router>
        <Header />

        <Routes>
          {/* Home page (your current layout) */}
          <Route
            path="/"
            element={
              <>
                <FrontPage />
                <BestSeller />
                <TopCat />
                <FeatProd />
                <About />
              </>
            }
          />

          {/* New page */}
          <Route path="/shop" element={<Shop />} />
          <Route path="/product-detail" element={<Product_detail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPass />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
