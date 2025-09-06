import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMockData } from '../hooks/useMockData';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import FileUpload from '../components/ui/FileUpload'; // Import the new component
import { UserPlus, Link as LinkIcon, Briefcase, HeartPulse, FileScan } from 'lucide-react';

const FormSection = ({ title, icon: Icon, children }) => (
    <div className="p-4 border rounded-lg">
        <h3 className="font-semibold text-lg mb-4 flex items-center text-gray-700">
            <Icon className="w-5 h-5 mr-3 text-primary" />
            {title}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {children}
        </div>
    </div>
);

const AddMigrantPage = () => {
    const navigate = useNavigate();
    const { addMigrant } = useMockData();
    
    const [formData, setFormData] = useState({
        name: '', dob: '', gender: 'Male', phoneNumber: '', emergencyContactName: '', emergencyContactPhone: '',
        abhaId: '', originState: '', occupation: '', employer: '', localAddress: '',
        bloodGroup: 'O+', allergies: '', existingConditions: '',
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    // This function will be called by the FileUpload component
    const handleOcrExtract = (extractedData) => {
        setFormData(prev => ({
            ...prev,
            existingConditions: extractedData.existingConditions.join(', '),
            allergies: extractedData.allergies.join(', '),
        }));
        alert('Health details extracted from the document have been filled into the form.');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newMigrant = { /* ... (rest of the submission logic is the same) ... */ 
            name: formData.name, dob: formData.dob, gender: formData.gender, phoneNumber: formData.phoneNumber, 
            emergencyContact: { name: formData.emergencyContactName, phone: formData.emergencyContactPhone }, 
            abhaId: formData.abhaId, originState: formData.originState, occupation: formData.occupation, 
            employer: formData.employer, localAddress: formData.localAddress, bloodGroup: formData.bloodGroup, 
            allergies: formData.allergies.split(',').map(s => s.trim()).filter(Boolean), 
            existingConditions: formData.existingConditions.split(',').map(s => s.trim()).filter(Boolean), 
            healthStatus: 'Healthy', dateOfArrival: new Date().toISOString().split('T')[0],
        };
        addMigrant(newMigrant);
        alert('Migrant successfully registered!');
        navigate('/migrants');
    };

    return (
        <Card>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <UserPlus className="w-7 h-7 mr-3 text-primary" />
                Register New Migrant
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* --- OCR UPLOAD SECTION --- */}
                <div className="p-4 border rounded-lg bg-primary-50">
                    <h3 className="font-semibold text-lg mb-4 flex items-center text-primary-800">
                        <FileScan className="w-5 h-5 mr-3" />
                        Auto-fill from Past Records (Optional)
                    </h3>
                    <FileUpload onExtract={handleOcrExtract} />
                </div>
                
                <FormSection title="Personal & Contact Details" icon={UserPlus}>
                    <Input id="name" label="Full Name" type="text" value={formData.name} onChange={handleChange} required />
                    <Input id="dob" label="Date of Birth" type="date" value={formData.dob} onChange={handleChange} required />
                    <Select id="gender" label="Gender" value={formData.gender} onChange={handleChange}><option>Male</option><option>Female</option><option>Other</option></Select>
                    <Input id="phoneNumber" label="Phone Number (Optional)" type="tel" value={formData.phoneNumber} onChange={handleChange} />
                    <Input id="emergencyContactName" label="Emergency Contact Name" type="text" value={formData.emergencyContactName} onChange={handleChange} required />
                    <Input id="emergencyContactPhone" label="Emergency Contact Phone" type="tel" value={formData.emergencyContactPhone} onChange={handleChange} required />
                </FormSection>
                
                <FormSection title="Unique ID (ABHA / Aadhaar)" icon={LinkIcon}>
                    <div className="md:col-span-2"><Input id="abhaId" label="Enter Unique ID" type="text" placeholder="e.g., ABHA, Aadhaar, or leave blank" value={formData.abhaId} onChange={handleChange} /></div>
                </FormSection>

                <FormSection title="Work & Residence Information" icon={Briefcase}>
                    <Input id="originState" label="State of Origin" type="text" value={formData.originState} onChange={handleChange} required />
                    <Input id="occupation" label="Occupation" type="text" value={formData.occupation} onChange={handleChange} required />
                    <Input id="employer" label="Current Employer / Worksite" type="text" value={formData.employer} onChange={handleChange} required />
                    <div className="md:col-span-2"><Input id="localAddress" label="Local Address / Camp Location" type="text" value={formData.localAddress} onChange={handleChange} required /></div>
                </FormSection>

                <FormSection title="Health Background" icon={HeartPulse}>
                    <Select id="bloodGroup" label="Blood Group" value={formData.bloodGroup} onChange={handleChange}><option>O+</option><option>O-</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option></Select>
                    <div className="md:col-span-2"><Input id="allergies" label="Allergies (comma-separated)" type="text" placeholder="e.g., Dust, Peanuts" value={formData.allergies} onChange={handleChange} /></div>
                    <div className="md:col-span-2"><Input id="existingConditions" label="Existing Conditions (comma-separated)" type="text" placeholder="e.g., Diabetes, Hypertension" value={formData.existingConditions} onChange={handleChange} /></div>
                </FormSection>

                <div className="flex justify-end space-x-4 pt-4">
                    <Button type="button" variant="secondary" onClick={() => navigate('/migrants')}>Cancel</Button>
                    <Button type="submit">Register Migrant</Button>
                </div>
            </form>
        </Card>
    );
};

export default AddMigrantPage;

