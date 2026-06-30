import React, { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import Register from './pages/Register';
import Search from './pages/Search';
import NewRequest from './pages/NewRequest';
import RequestFeed from './pages/RequestFeed';

function App() {
  const [page, setPage] = useState('home');

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home setPage={setPage} />;
      case 'register':
        return <Register setPage={setPage} />;
      case 'search':
        return <Search />;
      case 'new-request':
        return <NewRequest setPage={setPage} />;
      case 'feed':
        return <RequestFeed />;
      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <div>
      <Header page={page} setPage={setPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <footer style={{ borderTop: '1px solid var(--border-color)', marginTop: '4rem', padding: '1.5rem 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        <p>&copy; {new Date().getFullYear()} Blood Donor Finder. Keeping it simple, saving lives.</p>
      </footer>
    </div>
  );
}

export default App;
