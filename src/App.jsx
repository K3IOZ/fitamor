import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import MealPlan from './pages/MealPlan';
import WaterPage from './pages/WaterPage';
import ShoppingList from './pages/ShoppingList';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'mealplan':
        return <MealPlan />;
      case 'water':
        return <WaterPage />;
      case 'shopping':
        return <ShoppingList />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };
  
  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

export default App;
