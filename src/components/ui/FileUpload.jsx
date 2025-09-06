import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { UploadCloud, FileScan, CheckCircle, AlertCircle } from 'lucide-react';
import Button from './Button';

const FileUpload = ({ onExtract }) => {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState('idle'); // idle, uploading, scanning, success, error

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setStatus('uploading');
            // Simulate upload
            setTimeout(() => setStatus('scanning'), 1000);
        }
    };
    
    const handleExtract = () => {
        // Simulate OCR extraction and callback
        setStatus('success');
        onExtract({
            diagnosis: 'Viral Fever, Mild Dehydration',
            treatment: 'Paracetamol, ORS',
            notes: 'Patient reported symptoms starting 2 days ago. Advised rest and hydration.',
            existingConditions: ['Hypertension'],
            allergies: ['Sulfa Drugs']
        });
    };

    const resetState = () => {
        setFile(null);
        setStatus('idle');
    }

    if (status !== 'idle') {
        return (
            <div className="p-4 border rounded-lg bg-gray-50 text-center">
                <p className="font-semibold">{file.name}</p>
                 {status === 'uploading' && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}
                 {status === 'scanning' && <div className="flex items-center justify-center text-primary mt-2"><FileScan className="w-5 h-5 mr-2 animate-pulse" /> <p>Scanning Document...</p></div>}
                 {status === 'success' && (
                    <div className="mt-2">
                        <div className="flex items-center justify-center text-green-600"><CheckCircle className="w-5 h-5 mr-2" /> <p>Scan Complete!</p></div>
                        <p className="text-xs text-gray-500 mt-2">Data is ready to be filled into the form.</p>
                        <div className="flex justify-center space-x-2 mt-3">
                            <Button type="button" onClick={handleExtract}>Extract & Fill Form</Button>
                            <Button type="button" variant="secondary" onClick={resetState}>Clear</Button>
                        </div>
                    </div>
                )}
            </div>
        )
    }

    return (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-all">
            <input 
                type="file" 
                id="file-upload" 
                className="hidden" 
                onChange={handleFileChange}
                accept="image/*,.pdf"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
                <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">
                    <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-500">Image or PDF of past reports</p>
            </label>
        </div>
    );
};

FileUpload.propTypes = {
    onExtract: PropTypes.func.isRequired,
};

export default FileUpload;
