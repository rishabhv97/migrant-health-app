import React from 'react';
import { useMockData } from '../hooks/useMockData';
import { Link } from 'react-router-dom';
import StatCard from '../components/ui/StatCard';
import { Users, UserCheck, UserX, Activity } from 'lucide-react';
import Card from '../components/ui/Card';

const DashboardPage = () => {
  // Use mock data for the detailed lists, but static data for the main stats
  const { migrants } = useMockData();
  const atRiskMigrantsForList = migrants.filter(m => m.healthStatus === 'At Risk' || m.healthStatus === 'Needs Follow-up');

  // --- NEW: Large static data for the main stat cards ---
  const dashboardStats = {
    totalMigrants: 6528,
    healthy: 4135,
    atRisk: 993,
    totalEncounters: 15480,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Users} title="Total Migrants" value={dashboardStats.totalMigrants.toLocaleString()} color="blue" />
        <StatCard icon={UserCheck} title="Healthy" value={dashboardStats.healthy.toLocaleString()} color="green" />
        <StatCard icon={UserX} title="At Risk" value={dashboardStats.atRisk.toLocaleString()} color="red" />
        <StatCard icon={Activity} title="Total Encounters" value={dashboardStats.totalEncounters.toLocaleString()} color="yellow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card title="Recently Registered Migrants (Sample)">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3">Name</th>
                    <th scope="col" className="px-6 py-3">Origin State</th>
                    <th scope="col" className="px-6 py-3">Arrival Date</th>
                    <th scope="col" className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {migrants.slice(0, 5).map(migrant => (
                    <tr key={migrant.id} className="bg-white border-b hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{migrant.name}</td>
                      <td className="px-6 py-4">{migrant.originState}</td>
                      <td className="px-6 py-4">{migrant.dateOfArrival}</td>
                      <td className="px-6 py-4"><span className={`px-2 py-1 text-xs rounded-full ${migrant.healthStatus === 'Healthy' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{migrant.healthStatus}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
        <div>
          <Card title="At-Risk Individuals (Sample)">
             <ul className="divide-y divide-gray-200">
                {atRiskMigrantsForList.slice(0, 5).map(migrant => (
                    <li key={migrant.id} className="py-3 sm:py-4">
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0">
                                <img className="w-8 h-8 rounded-full" src={migrant.photoUrl} alt={`${migrant.name} profile`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">{migrant.name}</p>
                                <p className="text-sm text-gray-500 truncate">{migrant.originState}</p>
                            </div>
                            <Link to={`/migrants/${migrant.id}`} className="inline-flex items-center text-sm font-semibold text-primary hover:underline">
                                View
                            </Link>
                        </div>
                    </li>
                ))}
             </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

