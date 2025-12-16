import React from 'react';
import Calculator from './Calculator';
import './App.css'; 
function App() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh', 
      backgroundColor: '#f0f0f0' 
    }}>
      <Calculator />
    </div>
  );
}

export default App;