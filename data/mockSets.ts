export interface NailSet {
  id: string;
  slug: string;
  title: string;
  price: number;
  status: 'Available' | 'Sold Out' | '1 of 1';
  imageUrl: string;
  description: string;
  availableShapes: string[];
  availableLengths: string[];
}

export const mockSets: NailSet[] = [
  {
    id: 'set-01',
    slug: 'molten-chrome-aura',
    title: 'Cherry Ice',
    price: 85,
    status: '1 of 1',
    imageUrl: '/product/cherry-ice.jpeg', // Placeholder until you drop photos in public/
    description: 'Hand-sculpted 3D silver chrome over a sheer magnetic cat-eye base.',
    availableShapes: ['Almond', 'Coffin', 'Stiletto'],
    availableLengths: ['Short', 'Medium', 'Long'],
  },
  {
    id: 'set-02',
    slug: 'obsidian-glass-french',
    title: 'Pinstripe Blobs',
    price: 75,
    status: 'Available',
    imageUrl: '/product/pinstripe-blob.jpeg',
    description: 'Deep espresso jelly base with hand-painted velvet micro-french tips.',
    availableShapes: ['Square', 'Almond'],
    availableLengths: ['Short', 'Medium'],
  },
];
