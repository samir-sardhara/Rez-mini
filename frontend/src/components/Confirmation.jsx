import React from 'react'
export default function Confirmation({ data, onClose }){
  const { booking, newWallet } = data
  return (
    <div className="toast">
      <h3>Booking Confirmed 🎉</h3>
      <p>Merchant ID: {booking.merchantId}</p>
      <p>Slot: {booking.slot}</p>
      <p>Amount: ₹{booking.amount}</p>
      <p>Cashback added: ₹{booking.cashback} (now ₹{newWallet} in wallet)</p>
      <button onClick={onClose}>Close</button>
    </div>
  )
}