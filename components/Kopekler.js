export const KOPEK = [
    'KK........KK',
    'KKK......KKK',
    'KKAAAAAAAAKK',
    '.KAAAAAAAAK.',
    '.AAGAAAAGAA.',
    '.AAAAAAAAAA.',
    '.AAAASSAAAA.',
    '..AAASSAAA..',
    '..AAAAAAAA..',
    '...AAPPAA...',
    '....AAAA....',
];
const RENKLER = { K: '#6B4226', A: '#C68B59', G: '#2B1B10', S: '#2B1B10', P: '#F28B9B' };

const TUY = {
    sari: { K: '#B8863B', A: '#E8C07A' },
    siyah: { K: '#1E1E1E', A: '#3A3A3A' },
    beyaz: { K: '#C9B79C', A: '#F3E9D8' },
    kahve: { K: '#4A2C17', A: '#8B5A2B' },
    gri: { K: '#5E5E5E', A: '#A8A8A8' },
};

const IRK_TUYU = {
    labrador: 'sari', labradoodle: 'sari', leonberg: 'sari', lhasa: 'beyaz',
    lundehund: 'kahve', malamute: 'gri', malinois: 'kahve', maltese: 'beyaz',
    mastiff: 'sari', mexicanhairless: 'siyah', mountain: 'kahve', newfoundland: 'siyah',
    otterhound: 'gri', ovcharka: 'gri', papillon: 'beyaz', pekinese: 'sari',
    pembroke: 'sari', pinscher: 'siyah', pitbull: 'gri', pointer: 'beyaz',
    pomeranian: 'sari', poodle: 'beyaz', pug: 'sari', puggle: 'sari', pyrenees: 'beyaz',
};

export function irkRenkleri(irk) {
    const tuy = TUY[IRK_TUYU[irk]];
    return { ...RENKLER, ...tuy };
}