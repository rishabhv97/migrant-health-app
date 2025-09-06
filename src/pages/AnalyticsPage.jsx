import React, { useMemo } from 'react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
    PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import Card from '../components/ui/Card';
import InteractiveKeralaMap from '../components/maps/InteractiveKeralaMap';

const GENDER_COLORS = ['#0088FE', '#82ca9d', '#ffc658'];

const AnalyticsPage = () => {

    // --- NEW: Large static data for all charts ---
    const largeScaleData = useMemo(() => {
        const arrivalData = [
            { year: '2021', "Total New Migrants": 18520, "'At Risk' Arrivals": 1520, "'Needs Follow-up' Arrivals": 450 },
            { year: '2022', "Total New Migrants": 22450, "'At Risk' Arrivals": 2100, "'Needs Follow-up' Arrivals": 780 },
            { year: '2023', "Total New Migrants": 19890, "'At Risk' Arrivals": 1850, "'Needs Follow-up' Arrivals": 650 },
            { year: '2024', "Total New Migrants": 28760, "'At Risk' Arrivals": 3200, "'Needs Follow-up' Arrivals": 1150 },
            { year: '2025', "Total New Migrants": 26500, "'At Risk' Arrivals": 2900, "'Needs Follow-up' Arrivals": 980 }, // Projected
        ];

        const encounterData = [
            { name: 'Screening', count: 110500 },
            { name: 'Vaccination', count: 85200 },
            { name: 'Consultation', count: 135600 },
            { name: 'Emergency', count: 15400 },
        ];
        
        const genderData = [
            { name: 'Male', value: 68500 },
            { name: 'Female', value: 18300 },
            { name: 'Other', value: 450 },
        ];

        return { arrivalData, encounterData, genderData };
    }, []);

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Health Analytics</h2>

            <Card title="Migrant Registration Trend by Year">
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={largeScaleData.arrivalData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="linear" dataKey="Total New Migrants" stroke="#8884d8" strokeWidth={2} activeDot={{ r: 8 }} />
                        <Line type="linear" dataKey="'At Risk' Arrivals" stroke="#FFBB28" strokeWidth={2} />
                        <Line type="linear" dataKey="'Needs Follow-up' Arrivals" stroke="#FF8042" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3">
                    <Card title="Health Encounters by Type">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={largeScaleData.encounterData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip formatter={(value) => value.toLocaleString()} />
                                <Legend />
                                <Bar dataKey="count" fill="#006d77" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                     <Card title="Gender Distribution">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie data={largeScaleData.genderData} cx="50%" cy="50%" outerRadius={100} fill="#8884d8" dataKey="value" nameKey="name" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                    {largeScaleData.genderData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={GENDER_COLORS[index % GENDER_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value) => value.toLocaleString()} />
                                <Legend/>
                            </PieChart>
                        </ResponsiveContainer>
                    </Card>
                </div>
            </div>
            
            <Card title="District-wise Health Status Explorer">
                <InteractiveKeralaMap />
            </Card>
        </div>
    );
};

export default AnalyticsPage;

