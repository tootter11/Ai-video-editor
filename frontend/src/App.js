import React, { useState } from 'react';
import axios from 'axios';

const App = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [results, setResults] = useState(null);

    const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0]);
    };

    const handleUpload = async () => {
        if (!selectedFile) return;

        setProcessing(true);
        setResults(null);
        
        const formData = new FormData();
        formData.append("video", selectedFile);

        try {
            // Replace with your actual backend URL (e.g., deployed AWS endpoint)
            const response = await axios.post("http://localhost:8000/api/process_video/", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            
            setResults(response.data);
        } catch (error) {
            console.error("Video processing failed:", error.response ? error.response.data : error.message);
            setResults({ status: "error", message: "Processing failed." });
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>AI Video Editor</h1>
            <input type="file" onChange={handleFileChange} accept="video/*" />
            <button onClick={handleUpload} disabled={!selectedFile || processing}>
                {processing ? 'Processing...' : 'Start AI Analysis (Scene Cuts)'}
            </button>
            
            {results && (
                <pre style={{ marginTop: '20px', backgroundColor: '#eee', padding: '10px' }}>
                    {JSON.stringify(results, null, 2)}
                </pre>
            )}
        </div>
    );
};

export default App;