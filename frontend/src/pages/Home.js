import React from 'react';

function Home() {
  return (
    <div style={{ 
      textAlign: 'center', 
      paddingTop: '100px'
    }}>
      
      {/* Center Box */}
      <div
        style={{
          display: 'inline-block',
          padding: '40px 60px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          backgroundColor: 'white'
        }}
      >
        {/* Fingerprint Icon */}
        <div style={{ fontSize: '80px', color: '#007bff' }}>
          🫆🔍
        </div>

        {/* Title */}
        <h2 style={{ marginTop: '20px', color: '#0056d6' }}>
          Welcome to Fingerprint Insights Analysis
        </h2>

        {/* Description */}
        <p style={{ fontSize: '16px', color: '#444', maxWidth: '400px', margin: '0 auto' }}>
          Analyze stress, gender, disorders, and blood groups from fingerprints.
        </p>

        {/* Button */}
        <button
          style={{
            marginTop: '25px',
            backgroundColor: '#007bff',
            border: 'none',
            padding: '12px 28px',
            fontSize: '16px',
            fontWeight: 'bold',
            color: 'white',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
          onClick={() => window.location.href = '/analysis'}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Home;
