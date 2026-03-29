import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../src/pages/user/Homepage.jsx";
import { store } from "../src/configure/store.js";
import { Provider } from "react-redux";

import AddCart from "./pages/admin/manageUser/AddCart.jsx";
import AdminDashboardpage from "./pages/admin/AdminDashboardpage.jsx";
import AdminMenuPage from "./pages/admin/manageUser/pages/AdminMenuPage.jsx";

function App() {
  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Routes >
            <Route path="/" element={<HomePage />} />
            <Route path="/addcart" element={<AddCart />} />
            <Route path="/admindashboard" element={<AdminDashboardpage />} />
            <Route path="/admin/order" element={<AdminMenuPage />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
