import React, { useState } from 'react'
import { bookService } from '../api'
export default function MerchantDetails({ merchant, onBooked }){
  const [slot, setSlot] = useState(merchant.slots[0])
  const [loading, setLoading] = useState(false)
  async function handleBook(){
    setLoading(true)
    try{
      const payload = { userId: 1, merchantId: merchant.id, slot, amount: 500 }
      const res = await bookService(payload)
      onBooked(res.booking, res.wallet)
    }catch(e){ alert('Booking failed') }
    finally{ setLoading(false) }
  }
  return (
    <div>
      <h2>{merchant.name}</h2>
      <p className="muted">{merchant.category}</p>
      <div className="offer">Get {merchant.cashbackPercent}% back on this visit</div>
      <div className="slots">
        <label>Select a slot</label>
        <select value={slot} onChange={e=>setSlot(e.target.value)}>
          {merchant.slots.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="actions">
        <button className="primary" onClick={handleBook} disabled={loading}>{loading? 'Booking...':'Book Now'}</button>
      </div>
    </div>
  )
}