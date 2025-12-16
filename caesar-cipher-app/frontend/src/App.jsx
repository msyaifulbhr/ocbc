import React, { useState } from 'react';
import KeyGenerator from './components/KeyGenerator';
import Encryption from './components/Encryption';
import Decryption from './components/Decryption';

function App() {
  const [currentKey, setCurrentKey] = useState('');

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Caesar Cipher App</h1>
          <p className="text-gray-600">Secure your messages with a shuffled alphabet key.</p>
        </header>

        <KeyGenerator onKeyGenerated={setCurrentKey} />

        <Encryption currentKey={currentKey} />

        <Decryption currentKey={currentKey} />

        <footer className="text-center text-gray-500 text-sm mt-10">
          <p>Built with Go & React + Tailwind</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
