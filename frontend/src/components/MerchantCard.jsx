import React from 'react'
export default function MerchantCard({ merchant, onClick }){
  return (
    <div className="card" onClick={onClick}>
      <h3>{merchant.name}</h3>
      <p className="muted">{merchant.category}</p>
      <div className="cashback">Get {merchant.cashbackPercent}% back</div>
      <button className="book-btn">View & Book</button>
    </div>
  )
}