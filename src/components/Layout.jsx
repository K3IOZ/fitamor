import React from 'react';
import NavBar from './NavBar';

const Layout = ({ children, currentPage, onNavigate }) => {
  return (
    <div className="app">
      <header style={{
        background: 'linear-gradient(135deg, #FDF2F8 0%, #FFFBF5 100%)',
        padding: '10px 16px 14px 16px',
        textAlign: 'center',
        borderBottom: '2px solid #F472B6'
      }}>
        <img 
          src="/logo.png" 
          alt="fit'amor" 
          style={{ 
            height: '88px',
            width: 'auto',
            display: 'block',
            margin: '0 auto'
          }} 
        />
      </header>
      
      <main style={{ paddingBottom: '80px' }}>
        {children}
      </main>
      
      <NavBar currentPage={currentPage} onNavigate={onNavigate} />
    </div>
  );
};

export default Layout;
