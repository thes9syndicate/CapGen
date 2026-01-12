import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LandingScreen from './components/LandingScreen';
import InputForm from './components/InputForm';
import CaptionOutput from './components/CaptionOutput';
import Header from './components/Header';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    relationship: 'Friend',
    age: '',
    traits: '',
    notes: '',
    tone: 'Emotional',
    type: 'Birthday Caption'
  });

  const [caption, setCaption] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Router>
      <div className="min-h-screen gradient-bg">
        <Header />
        <Toaster 
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.98))',
              color: '#1f2937',
              borderRadius: '12px',
              border: '1px solid rgba(139, 92, 246, 0.1)',
              backdropFilter: 'blur(10px)',
            },
          }}
        />
        <Routes>
          <Route path="/" element={<LandingScreen />} />
          <Route 
            path="/generate" 
            element={
              <InputForm 
                formData={formData}
                setFormData={setFormData}
                setIsLoading={setIsLoading}
                setCaption={setCaption}
              />
            } 
          />
          <Route 
            path="/result" 
            element={
              <CaptionOutput 
                caption={caption}
                isLoading={isLoading}
                formData={formData}
                setCaption={setCaption}
                setIsLoading={setIsLoading}
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;