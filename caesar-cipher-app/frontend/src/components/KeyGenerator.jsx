import React, { useState } from 'react';

const KeyGenerator = ({ onKeyGenerated }) => {
    const [key, setKey] = useState('');
    const [loading, setLoading] = useState(false);

    const generateKey = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8080/generate-key');
            const data = await response.json();
            setKey(data.key);
            onKeyGenerated(data.key);
        } catch (error) {
            console.error('Error generating key:', error);
            alert('Failed to generate key. Is the backend running?');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">1. Generate Key</h2>
            <div className="flex flex-col gap-4">
                <button
                    onClick={generateKey}
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:bg-blue-300"
                >
                    {loading ? 'Generating...' : 'Generate New Key'}
                </button>
                {key && (
                    <div className="mt-2">
                        <p className="text-sm text-gray-600 mb-1">Generated Key:</p>
                        <div className="bg-gray-100 p-3 rounded font-mono break-all border border-gray-300">
                            {key}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default KeyGenerator;
