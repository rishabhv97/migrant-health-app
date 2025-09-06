import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMockData } from '../hooks/useMockData';
import PropTypes from 'prop-types';
import { 
    User, Calendar, MapPin, HeartPulse, ShieldCheck, Syringe, ClipboardList, 
    AlertTriangle, Printer, Globe, Info, Droplet, ShieldAlert 
} from 'lucide-react';

// ... (HealthStatusAlert, TabButton, InfoPill components are the same as before)
const HealthStatusAlert = ({ migrant }) => {
    const statusConfig = {
        'Healthy': { icon: ShieldCheck, style: 'bg-green-100 border-green-500 text-green-800', title: 'Your Health Status is Good', message: 'No immediate action required.' },
        'At Risk': { icon: AlertTriangle, style: 'bg-yellow-100 border-yellow-500 text-yellow-800', title: 'Attention Required', message: 'Follow treatment plan and attend next appointment.' },
        'Needs Follow-up': { icon: Info, style: 'bg-red-100 border-red-500 text-red-800', title: 'Important: Follow-Up Needed', message: 'A follow-up is required. Please visit a clinic.' }
    };
    const config = statusConfig[migrant.healthStatus];
    const Icon = config.icon;
    return <div className={`border-l-4 p-4 rounded-r-lg ${config.style}`}><div className="flex"><div className="py-1"><Icon className="w-6 h-6 mr-3" /></div><div><p className="font-bold">{config.title}</p><p className="text-sm">{config.message}</p></div></div></div>;
};
const TabButton = ({ label, activeTab, setActiveTab }) => <button onClick={() => setActiveTab(label)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === label ? 'bg-primary text-white' : 'text-gray-600 hover:bg-primary-50'}`}>{label}</button>;
const InfoPill = ({ icon: Icon, text }) => <div className="flex items-center bg-gray-100 text-gray-700 text-xs px-2.5 py-1.5 rounded-full"><Icon className="w-3.5 h-3.5 mr-1.5" /><span>{text}</span></div>;

const PublicProfilePage = () => {
    const { id } = useParams();
    const { getMigrantById, getEncountersByMigrantId } = useMockData();
    const [activeTab, setActiveTab] = useState('Summary');
    
    const migrant = getMigrantById(id);
    const allEncounters = getEncountersByMigrantId(id);
    const vaccinations = allEncounters.filter(e => e.type === 'Vaccination');
    const medicalHistory = allEncounters.filter(e => e.type !== 'Vaccination');

    if (!migrant) {
        return <div className="flex items-center justify-center h-screen bg-gray-100"><div className="text-center p-8 bg-white rounded-lg shadow-md"><h2 className="text-2xl font-bold text-danger">Profile Not Found</h2><p className="mt-2 text-gray-600">The requested health record could not be found.</p><Link to="/" className="mt-4 inline-block bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-700">Go to Admin Dashboard</Link></div></div>;
    }
    
    const encounterIcons = { 'Screening': ClipboardList, 'Vaccination': Syringe, 'Consultation': ClipboardList, 'Emergency': HeartPulse };

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <header className="bg-white p-4 flex justify-between items-center shadow-sm sticky top-0 z-10">
                <div className="flex items-center space-x-2"><HeartPulse className="w-7 h-7 text-primary" /><h1 className="text-lg font-bold text-gray-800">My Health Card</h1></div>
                <div className="flex space-x-2"><button onClick={() => window.print()} className="p-2 rounded-full hover:bg-gray-100 text-gray-600"><Printer className="w-5 h-5" /></button><button className="p-2 rounded-full hover:bg-gray-100 text-gray-600"><Globe className="w-5 h-5" /></button></div>
            </header>
            
            <main className="p-4 max-w-3xl mx-auto">
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                    <div className="flex-shrink-0"><img className="w-28 h-28 rounded-full object-cover border-4 border-primary-100" src={migrant.photoUrl} alt={migrant.name} /></div>
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl font-bold text-gray-800">{migrant.name}</h2>
                        <p className="text-gray-500 font-mono">ID: {migrant.id}</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-3">
                            <InfoPill icon={User} text={`${migrant.gender}, ${migrant.age} yrs`} />
                            <InfoPill icon={MapPin} text={`From ${migrant.originState}`} />
                            <InfoPill icon={Calendar} text={`Arrived: ${migrant.dateOfArrival}`} />
                        </div>
                    </div>
                    <div className="flex flex-col items-center"><img src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${window.location.href}`} alt="QR Code" /><p className="text-xs text-gray-500 mt-1">Scan for Record</p></div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-2 mb-6 flex justify-center space-x-2">
                    <TabButton label="Summary" activeTab={activeTab} setActiveTab={setActiveTab} /><TabButton label="Medical History" activeTab={activeTab} setActiveTab={setActiveTab} /><TabButton label="Vaccinations" activeTab={activeTab} setActiveTab={setActiveTab} />
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg">
                    {activeTab === 'Summary' && (
                        <div className="space-y-6">
                            <HealthStatusAlert migrant={migrant} />
                            
                            <div className="p-4 rounded-lg bg-accent border">
                                <h4 className="font-bold text-gray-800 mb-3">Key Health Info</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                                    <div className="bg-white p-3 rounded-lg border">
                                        <Droplet className="w-6 h-6 text-red-500 mx-auto mb-1" />
                                        <p className="text-xs text-gray-500">Blood Group</p>
                                        <p className="font-bold text-lg">{migrant.bloodGroup}</p>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg border">
                                        <ShieldAlert className="w-6 h-6 text-yellow-600 mx-auto mb-1" />
                                        <p className="text-xs text-gray-500">Allergies</p>
                                        <p className="font-semibold">{migrant.allergies.join(', ') || 'None'}</p>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg border">
                                        <HeartPulse className="w-6 h-6 text-blue-500 mx-auto mb-1" />
                                        <p className="text-xs text-gray-500">Conditions</p>
                                        <p className="font-semibold">{migrant.existingConditions.join(', ') || 'None'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'Medical History' && (
                        <div>
                             {medicalHistory.length > 0 ? medicalHistory.map(item => (
                                <div key={item.id} className="mb-4 p-4 border rounded-lg hover:bg-gray-50"><div className="flex items-start"><div className="bg-primary-100 p-2 rounded-full mr-4 mt-1">{React.createElement(encounterIcons[item.type], {className: "w-5 h-5 text-primary-700"})}</div><div><p className="font-bold text-gray-800">{item.diagnosis}</p><p className="text-sm text-gray-500">{item.type} on {item.date}</p><p className="text-sm mt-1"><strong>Treatment:</strong> {item.treatment}</p></div></div></div>
                            )) : <p className="text-center text-gray-500 py-4">No medical history recorded.</p>}
                        </div>
                    )}
                    
                    {activeTab === 'Vaccinations' && (
                        <div>
                            {vaccinations.length > 0 ? (
                                <table className="w-full text-left text-sm">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50"><tr><th className="px-4 py-2">Vaccine</th><th className="px-4 py-2">Details</th><th className="px-4 py-2">Date</th></tr></thead>
                                    <tbody>{vaccinations.map(vax => (<tr key={vax.id} className="border-b"><td className="px-4 py-3 font-medium text-gray-900">{vax.diagnosis}</td><td className="px-4 py-3 text-gray-600">{vax.treatment}</td><td className="px-4 py-3 text-gray-600">{vax.date}</td></tr>))}</tbody>
                                </table>
                            ) : <p className="text-center text-gray-500 py-4">No vaccination records found.</p>}
                        </div>
                    )}
                </div>
            </main>
             <footer className="text-center p-4 mt-8 text-xs text-gray-500"><p>Kerala Health Initiative &copy; 2025</p></footer>
        </div>
    );
};

export default PublicProfilePage;

