// Mock data for parking slots - easily replaceable with backend API
// Each slot has: id, status (empty/occupied/reserved), lastUpdated timestamp

export const mockSlots = [
  // Row 1
  { id: 'A1', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'A2', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'A3', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'A4', status: 'reserved', lastUpdated: new Date().toISOString() },
  { id: 'A5', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'A6', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'A7', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'A8', status: 'empty', lastUpdated: new Date().toISOString() },
  
  // Row 2
  { id: 'B1', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'B2', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'B3', status: 'reserved', lastUpdated: new Date().toISOString() },
  { id: 'B4', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'B5', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'B6', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'B7', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'B8', status: 'empty', lastUpdated: new Date().toISOString() },
  
  // Row 3
  { id: 'C1', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'C2', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'C3', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'C4', status: 'reserved', lastUpdated: new Date().toISOString() },
  { id: 'C5', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'C6', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'C7', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'C8', status: 'occupied', lastUpdated: new Date().toISOString() },
  
  // Row 4
  { id: 'D1', status: 'reserved', lastUpdated: new Date().toISOString() },
  { id: 'D2', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'D3', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'D4', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'D5', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'D6', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'D7', status: 'reserved', lastUpdated: new Date().toISOString() },
  { id: 'D8', status: 'empty', lastUpdated: new Date().toISOString() },
  
  // Row 5
  { id: 'E1', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'E2', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'E3', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'E4', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'E5', status: 'reserved', lastUpdated: new Date().toISOString() },
  { id: 'E6', status: 'empty', lastUpdated: new Date().toISOString() },
  { id: 'E7', status: 'occupied', lastUpdated: new Date().toISOString() },
  { id: 'E8', status: 'empty', lastUpdated: new Date().toISOString() },
];

// Helper function to get statistics from slots data
export const getSlotStats = (slots) => {
  const total = slots.length;
  const occupied = slots.filter(slot => slot.status === 'occupied').length;
  const vacant = slots.filter(slot => slot.status === 'empty').length;
  const reserved = slots.filter(slot => slot.status === 'reserved').length;
  
  return { total, occupied, vacant, reserved };
};

// Helper function to simulate real-time updates
export const simulateSlotUpdate = (slots) => {
  const updatedSlots = [...slots];
  const randomIndex = Math.floor(Math.random() * updatedSlots.length);
  const statuses = ['empty', 'occupied', 'reserved'];
  const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
  
  updatedSlots[randomIndex] = {
    ...updatedSlots[randomIndex],
    status: newStatus,
    lastUpdated: new Date().toISOString()
  };
  
  return updatedSlots;
};

// Mock chart data for occupancy trends
export const generateChartData = (timeWindow = '1h') => {
  const now = new Date();
  const dataPoints = timeWindow === '5m' ? 12 : timeWindow === '15m' ? 15 : 24;
  const labels = [];
  const data = [];
  
  for (let i = dataPoints - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - (i * (timeWindow === '5m' ? 25000 : timeWindow === '15m' ? 60000 : 150000)));
    labels.push(time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    data.push(Math.floor(Math.random() * 40) + 10); // Random occupancy between 10-50
  }
  
  return { labels, data };
};
