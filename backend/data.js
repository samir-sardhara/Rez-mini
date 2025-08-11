// In-memory data
const merchants = [
  { id: 1, name: 'Cafe Mocha', category: 'Cafe', cashbackPercent: 10, slots: ['10:00', '11:30', '13:00', '15:30'] },
  { id: 2, name: 'Spa Bliss', category: 'Spa', cashbackPercent: 15, slots: ['09:00', '12:00', '14:30', '17:00'] },
  { id: 3, name: 'Fit Gym', category: 'Gym', cashbackPercent: 5, slots: ['06:00', '07:30', '18:00', '20:00'] }
];
const users = [ { id: 1, name: 'Demo User', wallet: 0 } ];
const bookings = [];
module.exports = { merchants, users, bookings };