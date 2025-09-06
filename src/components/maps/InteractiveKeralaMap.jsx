import React, { useState, useMemo } from 'react';
import { ChevronDown, TrendingUp, UserCheck, UserX, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#00C49F', '#FFBB28', '#FF8042'];

const InteractiveKeralaMap = () => {
    // Default to Ernakulam to show data on initial load
    const [selectedDistrict, setSelectedDistrict] = useState('ernakulam'); 

    const selectedDistrictData = useMemo(() => {
        return districtData.find(d => d.id === selectedDistrict);
    }, [selectedDistrict]);
    
    const pieChartData = useMemo(() => {
        if (!selectedDistrictData) return [];
        return [
            { name: 'Healthy', value: selectedDistrictData.healthy },
            { name: 'At Risk', value: selectedDistrictData.atRisk },
            { name: 'Needs Follow-up', value: selectedDistrictData.needsFollowUp }
        ];
    }, [selectedDistrictData]);


    return (
        <div className="flex flex-col md:flex-row gap-8">
            {/* Left Side: Pie Chart */}
            <div className="w-full md:w-1/2 min-h-[400px] bg-gray-50 p-4 rounded-lg flex flex-col justify-center">
                <h4 className="text-xl font-bold text-center mb-2">
                    Health Status: {selectedDistrictData ? selectedDistrictData.name : 'Select a District'}
                </h4>
                {selectedDistrictData ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie 
                                data={pieChartData} 
                                cx="50%" 
                                cy="50%" 
                                innerRadius={60}
                                outerRadius={110} 
                                fill="#8884d8" 
                                paddingAngle={5}
                                dataKey="value" 
                                nameKey="name" 
                            >
                                {pieChartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => value.toLocaleString()} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                        <p>Please select a district from the list to view its data.</p>
                    </div>
                )}
            </div>

            {/* Right Side: District List */}
            <div className="w-full md:w-1/2">
                <h3 className="text-xl font-bold mb-4">Select a District</h3>
                <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                    {districtData.map((district) => (
                        <div key={district.id} className="border rounded-lg overflow-hidden">
                            <div
                                className={`flex items-center justify-between p-3 cursor-pointer ${selectedDistrict === district.id ? 'bg-primary-50' : 'hover:bg-gray-100'}`}
                                onClick={() => setSelectedDistrict(district.id === selectedDistrict ? null : district.id)}
                            >
                                <div className="flex items-center">
                                    <span className={`w-3 h-3 rounded-full mr-3 ${ district.riskLevel === 'High' ? 'bg-red-500' : district.riskLevel === 'Medium' ? 'bg-yellow-400' : 'bg-green-500'}`}></span>
                                    <span className="font-semibold">{district.name}</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                     <div className="text-sm text-gray-500 hidden lg:block">
                                        <span className="font-bold">{district.totalMigrants.toLocaleString()}</span> total
                                    </div>
                                    <ChevronDown className={`w-5 h-5 transition-transform ${selectedDistrict === district.id ? 'rotate-180' : ''}`} />
                                </div>
                            </div>
                            
                            {/* Expanded Details View */}
                            {selectedDistrict === district.id && (
                                <div className="p-4 bg-gray-50 border-t">
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div className="flex items-center">
                                            <TrendingUp className="w-4 h-4 mr-2 text-primary"/>
                                            <div>
                                                <p className="font-bold">{district.totalMigrants.toLocaleString()}</p>
                                                <p className="text-gray-600">Total Migrants</p>
                                            </div>
                                        </div>
                                         <div className="flex items-center">
                                            <UserCheck className="w-4 h-4 mr-2 text-green-600"/>
                                            <div>
                                                <p className="font-bold">{district.healthy.toLocaleString()}</p>
                                                <p className="text-gray-600">Healthy</p>
                                            </div>
                                        </div>
                                         <div className="flex items-center">
                                            <UserX className="w-4 h-4 mr-2 text-yellow-600"/>
                                            <div>
                                                <p className="font-bold">{district.atRisk.toLocaleString()}</p>
                                                <p className="text-gray-600">At Risk</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center">
                                            <AlertTriangle className="w-4 h-4 mr-2 text-red-600"/>
                                            <div>
                                                <p className="font-bold">{district.needsFollowUp.toLocaleString()}</p>
                                                <p className="text-gray-600">Needs Follow-up</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-3 border-t">
                                        <h5 className="font-semibold text-xs text-gray-500 uppercase mb-2">Top Occupations</h5>
                                        <div className="flex flex-wrap gap-2">
                                            {district.topOccupations.map(occ => (
                                                <span key={occ} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{occ}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Rich static data for the interactive list
const districtData = [
    { id: 'thiruvananthapuram', name: 'Thiruvananthapuram', riskLevel: 'Medium', totalMigrants: 8250, healthy: 7540, atRisk: 590, needsFollowUp: 120, topOccupations: ['Construction', 'IT Parks'] },
    { id: 'kollam', name: 'Kollam', riskLevel: 'Medium', totalMigrants: 6100, healthy: 5600, atRisk: 410, needsFollowUp: 90, topOccupations: ['Cashew Processing', 'Fisheries'] },
    { id: 'pathanamthitta', name: 'Pathanamthitta', riskLevel: 'Low', totalMigrants: 2800, healthy: 2650, atRisk: 120, needsFollowUp: 30, topOccupations: ['Agriculture', 'Retail'] },
    { id: 'alappuzha', name: 'Alappuzha', riskLevel: 'Medium', totalMigrants: 4500, healthy: 4100, atRisk: 350, needsFollowUp: 50, topOccupations: ['Coir Industry', 'Tourism'] },
    { id: 'kottayam', name: 'Kottayam', riskLevel: 'Low', totalMigrants: 3900, healthy: 3700, atRisk: 160, needsFollowUp: 40, topOccupations: ['Rubber Plantations', 'Printing'] },
    { id: 'idukki', name: 'Idukki', riskLevel: 'Low', totalMigrants: 2200, healthy: 2050, atRisk: 110, needsFollowUp: 40, topOccupations: ['Spice Plantations', 'Tourism'] },
    { id: 'ernakulam', name: 'Ernakulam', riskLevel: 'High', totalMigrants: 15200, healthy: 13500, atRisk: 1250, needsFollowUp: 450, topOccupations: ['Construction', 'Manufacturing', 'IT'] },
    { id: 'thrissur', name: 'Thrissur', riskLevel: 'Medium', totalMigrants: 7800, healthy: 7100, atRisk: 550, needsFollowUp: 150, topOccupations: ['Retail', 'Jewellery', 'Textiles'] },
    { id: 'palakkad', name: 'Palakkad', riskLevel: 'Medium', totalMigrants: 6900, healthy: 6200, atRisk: 580, needsFollowUp: 120, topOccupations: ['Agriculture', 'Manufacturing'] },
    { id: 'malappuram', name: 'Malappuram', riskLevel: 'High', totalMigrants: 9500, healthy: 8400, atRisk: 800, needsFollowUp: 300, topOccupations: ['Retail', 'Construction'] },
    { id: 'kozhikode', name: 'Kozhikode', riskLevel: 'Medium', totalMigrants: 7100, healthy: 6450, atRisk: 500, needsFollowUp: 150, topOccupations: ['Construction', 'Trade'] },
    { id: 'wayanad', name: 'Wayanad', riskLevel: 'Low', totalMigrants: 1900, healthy: 1750, atRisk: 100, needsFollowUp: 50, topOccupations: ['Agriculture', 'Tourism'] },
    { id: 'kannur', name: 'Kannur', riskLevel: 'Medium', totalMigrants: 5500, healthy: 5000, atRisk: 400, needsFollowUp: 100, topOccupations: ['Handloom', 'Plywood Industry'] },
    { id: 'kasaragod', name: 'Kasaragod', riskLevel: 'Low', totalMigrants: 3100, healthy: 2850, atRisk: 200, needsFollowUp: 50, topOccupations: ['Agriculture', 'Fisheries'] }
];

export default InteractiveKeralaMap;

