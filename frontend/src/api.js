const BASE = 'http://localhost:5000/api';
export async function getMerchants(){ return (await fetch(BASE + '/merchants')).json(); }
export async function bookService(payload){
  return (await fetch(BASE + '/book', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload) })).json();
}
export async function getWallet(userId=1){ return (await fetch(`${BASE}/users/${userId}/wallet`)).json(); }
export async function addCashback(payload){
  return (await fetch(BASE + '/add-cashback', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload) })).json();
}