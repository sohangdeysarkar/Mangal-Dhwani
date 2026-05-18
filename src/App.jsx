import React from 'react';

export default function App() {
  return (
    <div style={{ backgroundColor: '#060505', color: '#e8e6e3', minHeight: '100vh', fontFamily: 'sans-serif', padding: '40px' }}>
      <nav style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '80px' }}>
        <div style={{ width: '40px', height: '40px', border: '1px solid #b45309', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#b45309', fontWeight: 'bold' }}>M</div>
        <h1 style={{ fontSize: '24px', letterSpacing: '4px', textTransform: 'uppercase' }}>Mangal Dhwani</h1>
      </nav>

      <main style={{ maxWidth: '800px' }}>
        <h2 style={{ color: '#b45309', fontSize: '14px', letterSpacing: '8px', textTransform: 'uppercase', marginBottom: '20px' }}>Digital Preservation of Classical Art</h2>
        <h1 style={{ fontSize: '60px', marginBottom: '40px', lineHeight: '1' }}>Hindustani <br/><i>Resonance</i></h1>
        <p style={{ fontSize: '20px', color: '#a8a29e', marginBottom: '40px' }}>An advanced digital environment dedicated to the structural beauty and deep theory of Indian Classical music.</p>
        
        <button style={{ backgroundColor: '#f5f5f4', padding: '15px 40px', borderRadius: '50px', border: 'none', fontWeight: 'bold', textTransform: 'uppercase', cursor: 'pointer' }}>
          Enter the archive
        </button>

        <div style={{ marginTop: '80px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {['Surshadna', 'The 10 Thaats', 'Taalmala', 'Raga Library'].map((item, i) => (
            <div key={i} style={{ backgroundColor: '#0c0a0a', padding: '40px', border: '1px solid #292524' }}>
              <span style={{ color: '#57534e' }}>0{i + 1}</span>
              <h3 style={{ fontSize: '24px', marginTop: '10px' }}>{item}</h3>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}