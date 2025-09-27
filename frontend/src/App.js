import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Components/login/login';
import Register from './Components/Register/Register';
import AdminDashboard from './Components/AdminDashboard/AdminDashboard';




import EnvironmentM from './Components/Environment management/EnvironmentM';
import RelaySwitch from './Components/relayControll/RelaySwitch';
import Emonitoring from './Components/Monitoring Section/Emonitoring';
import Acontrol from './Components/Automatic Control/Acontrol';
import Mcontrol from './Components/Manual Control/Mcontrol';
import EnvironmentHistory from './Components/EnvironmentHistory/EnvironmentH';
import UpdateSchedule from './Components/Manual Control/UpdateSchedule';
import ProfilePage from './Components/Profile/ProfilePage';
import { useNavigate } from 'react-router-dom';
// import Waiting from './Components/waiting/waiting';

<<<<<<< Updated upstream
=======
//inventory
//import Home from "./Components/Home/Home";
import InventoryDashboard from "./Components/InventoryDashboard/InventoryDashboard"; 
//import AddItem from "./Components/AddItem/AddItem";
import AddInventory from "./Components/AddInventory/AddInventory";
import InventoryItems from "./Components/Items/Items";
import Reports from "./Components/Reports/Reports";
import Alerts from "./Components/Alerts/Alerts";
import Logouts from "./Components/Logouts/Logouts";
import UpdateInventory from "./Components/UpdateInventory/UpdateInventory";
import AddSupplier from "./Components/AddSupplier/AddSupplier"

import AddPurchase from "./Components/AddPurchase/AddPurchase";
import IntReport from "./Components/IntReport/IntReport";
import Supplies from "./Components/Supplies/Supplies";
import UpdateSuppler from "./Components/UpdateSuppler/UpdateSuppler";
import Purchases from "./Components/Purchases/Purchases";
import UpdatePurchase from "./Components/UpdatePurchase/UpdatePurchase";
import SupplierReport from "./Components/SupplierReport/SupplierReport";
import PurchaseReport from "./Components/PurchaseReport/PurchaseReport";


// Sales

import SalesDash from "./Components/SalesDash/SalesDash";


import AddSales from "./Components/Sales/AddSales";
import Sales from "./Components/Sales/Sales";
import UpdateSales from "./Components/Sales/UpdateSales";

// Customers
import AddCustomer from "./Components/Customer/AddCustomer";
import Customer from "./Components/Customer/Customer";
import UpdateCustomer from "./Components/Customer/UpdateCustomer";

// Products
import AddProduct from "./Components/Product/AddProduct";
import Product from "./Components/Product/Product";
import UpdateProduct from "./Components/Product/UpdateProduct";

// Stock
import AddStock from "./Components/Stock/AddStock";
import Stock from "./Components/Stock/Stock";
import UpdateStock from "./Components/Stock/UpdateStock";

// Orders
import AddOrder from "./Components/Order/AddOrder";
import Order from "./Components/Order/Order";
import UpdateOrder from "./Components/Order/UpdateOrder";




>>>>>>> Stashed changes
function App() {
   const Navigate = useNavigate();
  return (
    <div>
     <React.Fragment>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Navigate to="/" />} /> 
        <Route path="/register" element={<Register />} />
        <Route path="/waiting" element={<div>Waiting for role assignment...</div>} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/Environment_Manager-dashboard" element={<EnvironmentM />} />
         <Route path="/history" element={<EnvironmentHistory />} />
         <Route path="/monitoring" element={<Emonitoring />} />
             <Route path="/automatic-control" element={<Acontrol />} />
             <Route path="/manual-control" element={<Mcontrol />} />
              <Route path="/relay" element={<RelaySwitch />} />
              <Route path="/update/:id" element={<UpdateSchedule />} />
              <Route path="/profile" element={<ProfilePage />} />



           {/* sales Dashboard */}
          <Route path="/sales_manager-dashboard" element={<SalesDash />} />
          <Route path="/Dash" element={<SalesDash />} />

          {/* Sales */}
          <Route path="/AddSales" element={<AddSales />} />
          <Route path="/Sales" element={<Sales />} />
          <Route path="/Sales/:id" element={<UpdateSales />} />

          {/* Customers */}
          <Route path="/AddCustomer" element={<AddCustomer />} />
          <Route path="/Customer" element={<Customer />} />
          <Route path="/Customer/:id" element={<UpdateCustomer />} />

          {/* Products */}
          <Route path="/AddProduct" element={<AddProduct />} />
          <Route path="/Product" element={<Product />} />
          <Route path="/Product/:id" element={<UpdateProduct />} />

          {/* Stock */}
          <Route path="/AddStock" element={<AddStock />} />
          <Route path="/Stock" element={<Stock />} />
          <Route path="/Stock/:id" element={<UpdateStock />} />

          {/* Orders */}
          <Route path="/AddOrder" element={<AddOrder />} />
          <Route path="/Order" element={<Order />} />
          <Route path="/Order/:id" element={<UpdateOrder />} />





       
      </Routes>
     </React.Fragment>
    </div>
  );
}

export default App;  // ✅ THIS was missing
