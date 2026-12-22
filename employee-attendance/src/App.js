
import './App.css';
import CheckIn from './components/CheckIn';
import LoginPage from './components/LoginPage';
import Update from './components/Update';
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="Main">
      <h2>EMPLOYEE DETAILS</h2>
      <BrowserRouter>
        <Routes>
          <Route path="/CheckIn" element={<CheckIn />} />
          <Route path="/LoginPage" element={<LoginPage />} />
          <Route path="/Update" element={<Update />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
