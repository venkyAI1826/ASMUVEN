import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainPage from './pages/MainPage';
import LoginPage from './pages/LoginPage';
import TechnologyPage from './pages/TechnologyPage';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import SubHeader from './components/subheader/SubHeader';

function App() {
  return (
    <Router>
      <div className="App d-flex flex-column">
        <Header />
        <SubHeader />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/tech/:slug" element={<TechnologyPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
