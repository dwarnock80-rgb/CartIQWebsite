import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import SiteLayout from './components/SiteLayout';
import HomePage from './pages/HomePage';
import ToolsPage from './pages/ToolsPage';
import GrocerySavingsCalculator from './pages/GrocerySavingsCalculator';
import UnitPriceCalculator from './pages/UnitPriceCalculator';
import GroceryBudgetCalculator from './pages/GroceryBudgetCalculator';
import PersonalFoodInflationCalculator from './pages/PersonalFoodInflationCalculator';
import NotFoundPage from './pages/NotFoundPage';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <SiteLayout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/tools" element={<ToolsPage />} />
                    <Route path="/grocery-savings-calculator" element={<GrocerySavingsCalculator />} />
                    <Route path="/unit-price-calculator" element={<UnitPriceCalculator />} />
                    <Route path="/grocery-budget-calculator" element={<GroceryBudgetCalculator />} />
                    <Route path="/personal-food-inflation-calculator" element={<PersonalFoodInflationCalculator />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </SiteLayout>
        </Router>
    );
}

export default App;
