import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          {/* Placeholders for future routes */}
          <Route path="/academy" element={<div className="p-20 text-center">Academy Coming Soon</div>} />
          <Route path="/competitions" element={<div className="p-20 text-center">Competitions Coming Soon</div>} />
          <Route path="/forum" element={<div className="p-20 text-center">Forum Coming Soon</div>} />
          <Route path="/about" element={<div className="p-20 text-center">About Us Coming Soon</div>} />
          <Route path="/login" element={<div className="p-20 text-center">Login Coming Soon</div>} />
          <Route path="/register" element={<div className="p-20 text-center">Register Coming Soon</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;