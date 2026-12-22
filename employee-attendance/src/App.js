
import './App.css';
import EmpDetails from './components/EmpDetails';
import LoginPage from './components/LoginPage';
import Update from './components/Update';
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="Main">
      <BrowserRouter>
        <Routes>
          <Route path="/EmpDetails" element={<EmpDetails />} />
          <Route path="/LoginPage" element={<LoginPage />} />
          <Route path="/Update" element={<Update />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
