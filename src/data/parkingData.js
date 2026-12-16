
export const initialParkingSlots = [
  { id: 'A01', status: 'occupied', vehicle: 'RAA 123 A', parkingLot: 'Lot A' },
  { id: 'A02', status: 'available', vehicle: '', parkingLot: 'Lot A' },
  { id: 'A03', status: 'occupied', vehicle: 'RAB 456 B', parkingLot: 'Lot A' },
  { id: 'A04', status: 'available', vehicle: '', parkingLot: 'Lot A' },
  { id: 'A05', status: 'available', vehicle: '', parkingLot: 'Lot A' },
  { id: 'A06', status: 'occupied', vehicle: 'RAC 789 C', parkingLot: 'Lot A' },

  { id: 'B01', status: 'available', vehicle: '', parkingLot: 'Lot B' },
  { id: 'B02', status: 'occupied', vehicle: 'RAD 234 D', parkingLot: 'Lot B' },
  { id: 'B03', status: 'available', vehicle: '', parkingLot: 'Lot B' },
  { id: 'B04', status: 'available', vehicle: '', parkingLot: 'Lot B' },
  { id: 'B05', status: 'occupied', vehicle: 'RAE 567 E', parkingLot: 'Lot B' },
  { id: 'B06', status: 'available', vehicle: '', parkingLot: 'Lot B' }
];

export const initialSessions = [
  {
    id: 'TKT-001',
    vehicle: 'RAA 123 A',
    type: 'Car',
    slot: 'A01',
    parkingLot: 'Lot A',
    entryDate: '2026-12-16',
    entryTime: '08:15 AM',
    status: 'Active'
  },
  {
    id: 'TKT-002',
    vehicle: 'RAB 456 B',
    type: 'Motorcycle',
    slot: 'A03',
    parkingLot: 'Lot A',
    entryDate: '2026-12-16',
    entryTime: '08:30 AM',
    status: 'Active'
  },
  {
    id: 'TKT-003',
    vehicle: 'RAC 789 C',
    type: 'Car',
    slot: 'A06',
    parkingLot: 'Lot A',
    entryDate: '2026-12-15',
    entryTime: '08:45 AM',
    status: 'Active'
  },
  {
    id: 'TKT-004',
    vehicle: 'RAD 234 D',
    type: 'Van',
    slot: 'B02',
    parkingLot: 'Lot B',
    entryDate: '2026-12-15',
    entryTime: '09:00 AM',
    status: 'Active'
  },
  {
    id: 'TKT-005',
    vehicle: 'RAE 567 E',
    type: 'Car',
    slot: 'B05',
    parkingLot: 'Lot B',
    entryDate: '2026-12-14',
    entryTime: '09:10 AM',
    status: 'Active'
  }
];
