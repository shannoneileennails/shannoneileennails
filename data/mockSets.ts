export interface NailSet {
  id: string;
  slug: string;
  title: string;
  price: number;
  quantity: number; // how many you are making in this drop
  sold: number; // update as orders come in
  imageUrl: string;
  description: string;
  availableShapes: string[];
  availableLengths: string[];
}

export const remaining = (set: NailSet) => Math.max(set.quantity - set.sold, 0);

export const mockSets: NailSet[] = [
  {
    id: 'set-01',
    slug: 'cherry-ice',
    title: 'Cherry Ice',
    price: 85,
    quantity: 1,
    sold: 0,
    imageUrl: '/product/cherry-ice.jpeg',
    description: 'Deep cherry magnetic polish with an icy blue cat-eye flash.',
    availableShapes: ['Almond', 'Coffin', 'Stiletto'],
    availableLengths: ['Short', 'Medium', 'Long'],
  },
  {
    id: 'set-02',
    slug: 'pinstripe-blobs',
    title: 'Pinstripe Blobs',
    price: 75,
    quantity: 5,
    sold: 0,
    imageUrl: '/product/pinstripe-blob.jpeg',
    description: 'Red and black pinstripes with raised, glossy 3D blobs.',
    availableShapes: ['Square', 'Almond'],
    availableLengths: ['Short', 'Medium'],
  },
];
