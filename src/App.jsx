import { Route, Routes } from 'react-router-dom';
import Login from './pages/common/Login.jsx';
import Register from './pages/common/Register.jsx';

function App() {
  return (
    <main>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </main>
  );
}

export default App;
