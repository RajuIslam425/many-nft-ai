
'use client';

import { useState } from 'react';

export default function Home() {
  const [balance, setBalance] = useState(0);

  return (
    <main className="container">
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 0'
      }}>
        <h2 className="gradient-text">MANY NFT AI</h2>
        <button className="gradient-button">Connect Wallet</button>
      </header>

      <section style={{
        textAlign: 'center',
        padding: '60px 10px'
      }}>
        <h1 style={{fontSize: '36px', marginBottom: '15px'}}>
          Welcome to <span className="gradient-text">MANY NFT AI</span>
        </h1>

        <p style={{color: '#a1a1aa', marginBottom: '30px'}}>
          Your AI Powered NFT Mining Platform
        </p>

        <div className="card">
          <h3>My Mining Dashboard</h3>
          <h1 style={{fontSize: '42px', margin: '20px'}}>
            {balance.toFixed(2)} MANY
          </h1>
          <p style={{color: '#a1a1aa'}}>Mining Balance</p>

          <button
            className="gradient-button"
            style={{marginTop: '25px'}}
            onClick={() => setBalance(balance + 1)}
          >
            Start Demo Mining
          </button>
        </div>
      </section>

      <section className="card">
        <h3>Platform Features</h3>
        <p style={{marginTop: '15px'}}>🤖 AI Powered Mining</p>
        <p style={{marginTop: '15px'}}>🎨 NFT Marketplace</p>
        <p style={{marginTop: '15px'}}>💰 User Dashboard</p>
        <p style={{marginTop: '15px'}}>🔐 Secure Account System</p>
      </section>

      <footer style={{
        textAlign: 'center',
        padding: '40px 0',
        color: '#9ca3af'
      }}>
        © 2026 MANY NFT AI. All Rights Reserved.
      </footer>
    </main>
  );
}
