import React from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DashboardPage from './pages/DashboardPage';
import MigrantsPage from './pages/MigrantsPage';
import ProfilePage from './pages/ProfilePage';
import AnalyticsPage from './pages/AnalyticsPage';
import PublicProfilePage from './pages/PublicProfilePage';
import AddMigrantPage from './pages/AddMigrantPage'; // Import the new page
import { DataProvider } from './hooks/useMockData';
import PropTypes from 'prop-types';

const AdminLayout = ({ children }) => (
  <div className="flex h-screen bg-gray-100 font-sans">
    <Sidebar />
    <div className="flex-1 flex flex-col overflow-hidden">
      <Header />
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-6 lg:p-8">
        {children}
      </main>
    </div>
  </div>
);

AdminLayout.propTypes = {
    children: PropTypes.node.isRequired,
};

function App() {
  return (
    <DataProvider>
      <HashRouter>
        <Routes>
          <Route path="/profile/:id" element={<PublicProfilePage />} />

          <Route path="/*" element={
            <AdminLayout>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/migrants" element={<MigrantsPage />} />
                <Route path="/migrants/:id" element={<ProfilePage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/add-migrant" element={<AddMigrantPage />} /> {/* Add the new route */}
              </Routes>
            </AdminLayout>
          } />
        </Routes>
      </HashRouter>
    </DataProvider>
  );
}

export default App;

