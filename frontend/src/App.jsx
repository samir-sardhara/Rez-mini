import React, { useEffect, useState } from 'react'
import { getMerchants, getWallet } from './api'
import MerchantList from './components/MerchantList'
import Confirmation from './components/Confirmation'
import MerchantDetails from './components/MerchantDetails'

export default function App(){
  const [merchants, setMerchants] = useState([])
  const [selected, setSelected] = useState(null)
  const [confirmation, setConfirmation] = useState(null)
  const [wallet, setWallet] = useState(0)

  useEffect(() => {
    getMerchants().then(setMerchants)
    getWallet(1).then(r => setWallet(r.wallet || 0))
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>ReZ Mini — Merchants</h1>
        <div className="wallet">ReZ Coins: ₹{wallet}</div>
      </header>
      <main>
        <MerchantList merchants={merchants} onSelect={m => setSelected(m)} />
      </main>
      {selected && (
        <div className="modal">
          <div className="modal-content">
            <button className="close" onClick={() => setSelected(null)}>✕</button>
            <MerchantDetails merchant={selected} onBooked={(booking, newWallet) => {
              setSelected(null)
              setConfirmation({ booking, newWallet })
              setWallet(newWallet)
            }} />
          </div>
        </div>
      )}
      {confirmation && (
        <Confirmation data={confirmation} onClose={() => setConfirmation(null)} />
      )}
      <footer className="footer">Built with ❤️ — Demo</footer>
    </div>
  )
}