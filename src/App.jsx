import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import ApartmentForm from './pages/landlord/ApartmentForm.jsx';
import Interested from './pages/landlord/Interested.jsx';
import MyApartments from './pages/landlord/MyApartments.jsx';
import Home from './pages/common/Home.jsx';
import Login from './pages/common/Login.jsx';
import Profile from './pages/common/Profile.jsx';
import Register from './pages/common/Register.jsx';
import Landlords from './pages/renter/Landlords.jsx';
import LandlordPage from './pages/renter/LandlordPage.jsx';
import MyInterests from './pages/renter/MyInterests.jsx';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/landlords" element={<ProtectedRoute role="renter"><Landlords /></ProtectedRoute>} />
          <Route path="/landlords/:id" element={<ProtectedRoute role="renter"><LandlordPage /></ProtectedRoute>} />
          <Route path="/my-interests" element={<ProtectedRoute role="renter"><MyInterests /></ProtectedRoute>} />
          <Route path="/landlord/apartments" element={<ProtectedRoute role="landlord"><MyApartments /></ProtectedRoute>} />
          <Route path="/landlord/apartments/new" element={<ProtectedRoute role="landlord"><ApartmentForm /></ProtectedRoute>} />
          <Route path="/landlord/apartments/:id/edit" element={<ProtectedRoute role="landlord"><ApartmentForm /></ProtectedRoute>} />
          <Route path="/landlord/apartments/:id/interests" element={<ProtectedRoute role="landlord"><Interested /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
