export const SKUS = [
  { id: '1', sku: 'WHE-LIBERTY2-48', name: 'Liberty II 48" LED lightbar, red/blue', vendor: 'Whelen', category: 'Lightbars', cost: 2184, sell: 2730, stock: 'in_stock', sync: 'synced' },
  { id: '2', sku: 'FSG-PATHFINDER', name: 'PathFinder siren / light controller', vendor: 'Federal Signal', category: 'Sirens', cost: 1092.5, sell: 1365.63, stock: 'low_stock', sync: 'synced' },
  { id: '3', sku: 'C3-Z3-SRN', name: 'Z3 siren with remote amp', vendor: 'Code 3', category: 'Sirens', cost: 689, sell: 861.25, stock: 'in_stock', sync: 'failed' },
  { id: '4', sku: 'SO-MPOWER-4', name: 'mPower 4" fascia light, dual color', vendor: 'SoundOff Signal', category: 'Perimeter', cost: 118.4, sell: 148, stock: 'in_stock', sync: 'synced' },
  { id: '5', sku: 'HAV-C-VS-1012', name: 'Vehicle-specific console, Tahoe 2021+', vendor: 'Havis', category: 'Consoles', cost: 512, sell: 640, stock: 'out_of_stock', sync: 'pending' },
  { id: '6', sku: 'SET-PK0400', name: 'PK0400 push bumper, Explorer PIU', vendor: 'Setina', category: 'Push bumpers', cost: 465, sell: 581.25, stock: 'in_stock', sync: 'synced' },
  { id: '7', sku: 'WHE-ION-TS', name: 'ION T-Series surface mount, amber', vendor: 'Whelen', category: 'Perimeter', cost: 96.2, sell: 120.25, stock: 'in_stock', sync: 'synced' },
  { id: '8', sku: 'GAM-AA-PB', name: 'Gamber-Johnson armrest pole base', vendor: 'Gamber-Johnson', category: 'Mounts', cost: 141, sell: 176.25, stock: 'low_stock', sync: 'draft' },
  { id: '9', sku: 'FSG-ES100C', name: 'ES100C 100W speaker', vendor: 'Federal Signal', category: 'Speakers', cost: 168, sell: 210, stock: 'in_stock', sync: 'synced' },
  { id: '10', sku: 'C3-MX7000', name: 'MX7000 52" lightbar, red/white', vendor: 'Code 3', category: 'Lightbars', cost: 1984, sell: 2480, stock: 'in_stock', sync: 'synced' },
  { id: '11', sku: 'SO-NFORCE-ICL', name: 'nForce interior lightbar', vendor: 'SoundOff Signal', category: 'Interior', cost: 588, sell: 735, stock: 'in_stock', sync: 'synced' },
  { id: '12', sku: 'HAV-C-ARM-103', name: 'Console armrest, side mount', vendor: 'Havis', category: 'Consoles', cost: 84, sell: 105, stock: 'in_stock', sync: 'synced' },
];
export const QUEUE = [
  { id: 'q1', sku: 'WHE-LIBERTY2-48', title: 'Liberty II 48" lightbar', vendor: 'Whelen', batch: 'Batch 2026-11-26', oldCost: 2120, newCost: 2184, status: 'pending' },
  { id: 'q2', sku: 'WHE-ION-TS', title: 'ION T-Series, amber', vendor: 'Whelen', batch: 'Batch 2026-11-26', oldCost: 98.5, newCost: 96.2, status: 'pending' },
  { id: 'q3', sku: 'WHE-CORE', title: 'CenCom Core controller', vendor: 'Whelen', batch: 'Batch 2026-11-26', oldCost: 1410, newCost: 1532, status: 'pending' },
  { id: 'q4', sku: 'WHE-M4-RB', title: 'M4 linear super-LED, red/blue', vendor: 'Whelen', batch: 'Batch 2026-11-26', oldCost: 142, newCost: 149.1, status: 'pending' },
  { id: 'q5', sku: 'FSG-PATHFINDER', title: 'PathFinder controller', vendor: 'Federal Signal', batch: 'Batch 2026-11-25', oldCost: 1060, newCost: 1092.5, status: 'pending' },
  { id: 'q6', sku: 'SO-BLUEPRINT', title: 'bluePRINT 8-output relay', vendor: 'SoundOff Signal', batch: 'Batch 2026-11-24', oldCost: 410, newCost: 410, status: 'approved' },
  { id: 'q7', sku: 'C3-Z3-SRN', title: 'Z3 siren', vendor: 'Code 3', batch: 'Batch 2026-11-22', oldCost: 640, newCost: 689, status: 'rejected', reason: 'Wrong SKU match' },
];
export const NAV_ICONS = ['LayoutDashboard', 'Package', 'Inbox', 'Truck', 'Building2', 'FileText', 'Wrench', 'Settings'];
