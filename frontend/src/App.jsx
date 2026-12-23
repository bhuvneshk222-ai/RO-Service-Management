import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import RoutesPage from "./pages/Routes";
import CustomerDetails from "./pages/CustomerDetails";
import Reminders from "./pages/Reminders";
import Payments from "./pages/Payments";
import ServiceHistory from "./pages/ServiceHistory";


function App() {

  return (

    <BrowserRouter>

      <MainLayout>

        <Routes>

          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/customers"
            element={<Customers />}
          />

          <Route
            path="/routes"
            element={<RoutesPage />}
          />

          <Route
            path="/customers/:id"
            element={<CustomerDetails />}
          />

          <Route
            path="/reminders"
            element={<Reminders />}
          />

          <Route
            path="/payments"
            element={<Payments />}
          />
          <Route
  path="/history"
  element={<ServiceHistory />}
/>

        </Routes>

      </MainLayout>

    </BrowserRouter>

  );

}

export default App;