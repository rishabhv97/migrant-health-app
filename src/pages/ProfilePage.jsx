import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMockData } from '../hooks/useMockData';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Model';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import FileUpload from '../components/ui/FileUpload'; // Import FileUpload
import { PlusCircle, User, Calendar, MapPin, Phone, Link as LinkIcon, Briefcase, HeartPulse, Droplet, ShieldAlert, FileScan } from 'lucide-react';

const NewEncounterForm = ({ migrantId, onClose }) => {
    const { addEncounter } = useMockData();
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        type: 'Consultation',
        diagnosis: '',
        treatment: '',
        notes: '',
    });

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
    };
    
    // Handle data from OCR
    const handleOcrExtract = (extractedData) => {
         setFormData(prev => ({
            ...prev,
            diagnosis: extractedData.diagnosis,
            treatment: extractedData.treatment,
            notes: `Data extracted from uploaded document. ${extractedData.notes}`,
        }));
        alert('Encounter details extracted and filled into the form.');
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        addEncounter({ ...formData, migrantId });
        alert('New encounter added!');
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* --- OCR UPLOAD SECTION for Encounters --- */}
            <div className="p-4 border rounded-lg bg-primary-50">
                <h4 className="font-semibold text-md mb-2 flex items-center text-primary-800">
                    <FileScan className="w-5 h-5 mr-2" />
                    Auto-fill from a Report
                </h4>
                <FileUpload onExtract={handleOcrExtract} />
            </div>

            <Input id="date" label="Date" type="date" value={formData.date} onChange={handleChange} required />
            <Select id="type" label="Encounter Type" value={formData.type} onChange={handleChange}><option>Screening</option><option>Vaccination</option><option>Consultation</option><option>Emergency</option></Select>
            <Input id="diagnosis" label="Diagnosis / Reason" type="text" value={formData.diagnosis} onChange={handleChange} required placeholder="Auto-filled from scan" />
            <Input id="treatment" label="Treatment Given" type="text" value={formData.treatment} onChange={handleChange} required placeholder="Auto-filled from scan" />
            <Textarea id="notes" label="Additional Notes" value={formData.notes} onChange={handleChange} placeholder="Auto-filled from scan" />
            <div className="flex justify-end space-x-3 pt-4">
                <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                <Button type="submit">Save Encounter</Button>
            </div>
        </form>
    );
};

// ... (The rest of the ProfilePage component remains unchanged)
const InfoItem = ({ icon: Icon, label, value }) => ( <div className="flex items-start"><Icon className="w-5 h-5 text-primary-700 mr-3 mt-1 flex-shrink-0" /><div><p className="text-sm text-gray-500">{label}</p><p className="font-medium text-gray-800">{value || 'N/A'}</p></div></div> );
const ProfilePage = () => {
    const { id } = useParams();
    const { getMigrantById, getEncountersByMigrantId } = useMockData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const migrant = getMigrantById(id);
    const encounters = getEncountersByMigrantId(id);
    if (!migrant) return <Card><p>Migrant not found.</p></Card>;
    const healthStatusColor = migrant.healthStatus === 'Healthy' ? 'bg-green-100 text-green-800' : migrant.healthStatus === 'At Risk' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800';
    return (
        <>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`New Health Encounter for ${migrant.name}`}>
                <NewEncounterForm migrantId={migrant.id} onClose={() => setIsModalOpen(false)} />
            </Modal>
            <div className="space-y-6">
                <Card>
                    <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                        <img className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg" src={migrant.photoUrl} alt={migrant.name} />
                        <div className="flex-1 text-center md:text-left">
                            <h2 className="text-3xl font-bold text-gray-800">{migrant.name}</h2>
                            <p className="text-gray-500 font-mono">{migrant.id}</p>
                            <div className={`mt-2 inline-block px-3 py-1 text-sm font-semibold rounded-full ${healthStatusColor}`}>{migrant.healthStatus}</div>
                        </div>
                    </div>
                </Card>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card title="Personal & Work Details"><div className="space-y-4"><InfoItem icon={User} label="Personal" value={`${migrant.gender}, ${migrant.age} years (DOB: ${migrant.dob})`} /><InfoItem icon={Phone} label="Contact" value={`${migrant.phoneNumber || 'Not Provided'} (Emergency: ${migrant.emergencyContact.name} - ${migrant.emergencyContact.phone})`} /><InfoItem icon={LinkIcon} label="Unique ID" value={migrant.abhaId || 'N/A'} /><InfoItem icon={MapPin} label="Origin & Arrival" value={`From ${migrant.originState}, Arrived on ${migrant.dateOfArrival}`} /><InfoItem icon={Briefcase} label="Occupation" value={`${migrant.occupation} at ${migrant.employer}`} /><InfoItem icon={MapPin} label="Local Address" value={migrant.localAddress} /></div></Card>
                    <Card title="Health Background"><div className="space-y-4"><InfoItem icon={Droplet} label="Blood Group" value={migrant.bloodGroup} /><InfoItem icon={ShieldAlert} label="Allergies" value={migrant.allergies.join(', ') || 'None'} /><InfoItem icon={HeartPulse} label="Existing Conditions" value={migrant.existingConditions.join(', ') || 'None'} /></div></Card>
                </div>
                <Card>
                    <div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold text-gray-800">Health Encounter History</h3><Button onClick={() => setIsModalOpen(true)}><PlusCircle className="w-5 h-5 mr-2" />New Encounter</Button></div>
                    <div className="space-y-4">{encounters.length > 0 ? encounters.map(encounter => (<div key={encounter.id} className="p-4 border rounded-lg bg-white hover:shadow-md transition-shadow"><div className="flex justify-between items-start"><div><p className="font-semibold text-primary">{encounter.type} on {encounter.date}</p><p className="text-md font-bold text-gray-800 mt-1">{encounter.diagnosis}</p><p className="text-sm text-gray-600 mt-1">Treatment: {encounter.treatment}</p></div><span className="text-xs px-2 py-1 bg-gray-100 rounded-full">{encounter.id}</span></div>{encounter.notes && <p className="text-sm text-gray-500 mt-2 pt-2 border-t">Notes: {encounter.notes}</p>}</div>)) : <p className="text-center text-gray-500 py-4">No health encounters recorded.</p>}</div>
                </Card>
            </div>
        </>
    );
};

export default ProfilePage;

