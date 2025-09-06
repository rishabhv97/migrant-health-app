import React, { useState } from 'react';
import { useMockData } from '../hooks/useMockData';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import { PlusCircle, Search, Link as LinkIcon } from 'lucide-react';
import Button from '../components/ui/Button';

const MigrantsPage = () => {
  const { migrants } = useMockData();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMigrants = migrants.filter(migrant =>
    migrant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    migrant.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    migrant.originState.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">Health Analytics</h2>
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, ID, state..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
            />
          </div>
          {/* This button is now a link to the registration page */}
          <Link to="/add-migrant">
            <Button>
              <PlusCircle className="w-5 h-5 mr-2"/>
              Add Migrant
            </Button>
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3">Name</th>
              <th scope="col" className="px-6 py-3">Origin State</th>
              <th scope="col" className="px-6 py-3">Health Status</th>
              <th scope="col" className="px-6 py-3">ABHA Linked</th>
              <th scope="col" className="px-6 py-3"><span className="sr-only">View</span></th>
            </tr>
          </thead>
          <tbody>
            {filteredMigrants.map(migrant => (
              <tr key={migrant.id} className="bg-white border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">
                    <div className="flex items-center">
                        <img src={migrant.photoUrl} alt={migrant.name} className="w-10 h-10 rounded-full mr-4" />
                        <div>
                            <div>{migrant.name}</div>
                            <div className="text-xs text-gray-500">{migrant.id}</div>
                        </div>
                    </div>
                </td>
                <td className="px-6 py-4">{migrant.originState}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      migrant.healthStatus === 'Healthy' ? 'bg-green-100 text-green-800' 
                      : migrant.healthStatus === 'At Risk' ? 'bg-yellow-100 text-yellow-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                      {migrant.healthStatus}
                  </span>
                </td>
                <td className="px-6 py-4">
                    {migrant.abhaId ? (
                        <LinkIcon className="w-5 h-5 text-green-600" title={`Linked: ${migrant.abhaId}`} />
                    ) : (
                        <LinkIcon className="w-5 h-5 text-gray-300" title="Not Linked" />
                    )}
                </td>
                <td className="px-6 py-4 text-right">
                  <Link to={`/migrants/${migrant.id}`} className="font-medium text-primary hover:underline">View Profile</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default MigrantsPage;

