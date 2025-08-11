import React from 'react'
import MerchantCard from './MerchantCard'
export default function MerchantList({ merchants, onSelect }){
  return <div className="grid">{merchants.map(m => <MerchantCard key={m.id} merchant={m} onClick={() => onSelect(m)} />)}</div>
}