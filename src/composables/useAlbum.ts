// src/composables/useAlbum.ts
import { ref, computed } from 'vue';
import type { Sticker } from '@/types/sticker';
import { mockStickers } from '@/data/mockData';

export function useAlbum() {
  const stickers = ref<Sticker[]>([...mockStickers]);
  const searchQuery = ref('');
  const filterType = ref<'all' | 'collected' | 'pending'>('all');

  const totalStickers = computed(() => stickers.value.length);
  const collectedCount = computed(() => stickers.value.filter(s => s.collected).length);
  const pendingCount = computed(() => totalStickers.value - collectedCount.value);
  const progress = computed(() => (collectedCount.value / totalStickers.value) * 100);

  const filteredStickers = computed(() => {
    let result = [...stickers.value];
    
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      result = result.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.country.toLowerCase().includes(query)
      );
    }
    
    if (filterType.value === 'collected') {
      result = result.filter(s => s.collected);
    } else if (filterType.value === 'pending') {
      result = result.filter(s => !s.collected);
    }
    
    return result;
  });

  const collectedStickers = computed(() => stickers.value.filter(s => s.collected));

  const markCollected = (stickerId: number) => {
    const sticker = stickers.value.find(s => s.id === stickerId);
    if (sticker) {
      sticker.collected = !sticker.collected;
    }
  };

  const setSearchQuery = (query: string) => {
    searchQuery.value = query;
  };

  const setFilterType = (type: 'all' | 'collected' | 'pending') => {
    filterType.value = type;
  };

  const stickersByCountry = computed(() => {
    const countries: { [key: string]: { country: string; total: number; collected: number } } = {};
    
    stickers.value.forEach(sticker => {
      if (!countries[sticker.country]) {
        countries[sticker.country] = { country: sticker.country, total: 0, collected: 0 };
      }
      countries[sticker.country].total++;
      if (sticker.collected) countries[sticker.country].collected++;
    });
    
    return Object.values(countries);
  });

  return {
    stickers,
    searchQuery,
    filterType,
    totalStickers,
    collectedCount,  // Isso é um computed, no template use .value
    pendingCount,
    progress,
    filteredStickers,
    collectedStickers,
    stickersByCountry,
    markCollected,
    setSearchQuery,
    setFilterType
  };
}