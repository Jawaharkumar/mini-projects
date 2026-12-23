
import './App.css';
import EmpDetails from './components/EmpDetails';
import LoginPage from './components/LoginPage';
import Register from './components/Register';
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="Main">
      <BrowserRouter>
        <Routes>
          <Route path="/EmpDetails" element={<EmpDetails />} />
          <Route path="/LoginPage" element={<LoginPage />} />
          <Route path="/Register" element={<Register />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
