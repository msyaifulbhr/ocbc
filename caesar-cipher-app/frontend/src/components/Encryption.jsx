import React, { useState } from 'react';

const Encryption = ({ currentKey }) => {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [loading, setLoading] = useState(false);

    const handleEncrypt = async () => {
        if (!currentKey) {
            alert('Please generate a key first!');
            return;
        }
        if (!input) return;

        setLoading(true);
        try {
            const response = await fetch('http://localhost:8080/encrypt', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ input, key: currentKey }),
            });
            const data = await response.json();
            setOutput(data.result);
        } catch (error) {
            console.error('Error encrypting:', error);
            alert('Encryption failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">2. Encrypt Text</h2>
            <div className="flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Plain Text Input</label>
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        rows="3"
                        placeholder="Enter text to encrypt..."
                    />
                </div>

                <button
                    onClick={handleEncrypt}
                    disabled={loading || !currentKey}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition disabled:bg-green-300 disabled:cursor-not-allowed"
                >
                    {loading ? 'Encrypting...' : 'Encrypt'}
                </button>

                {output && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Encrypted Output</label>
                        <div className="bg-gray-100 p-3 rounded font-mono break-all border border-gray-300">
                            {output}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Encryption;
