import { Product } from '@/src/types';
import i18n from '@/src/i18n';

export const productService = {                                         //create service
  async getAll(categoryFilter?: string | 'All'): Promise<Product[]> {
    const MOCK_PRODUCTS: Product[] = [
      { id: '1', name: i18n.t('pharmacy.products.gel.name'), description: i18n.t('pharmacy.products.gel.desc'), price: 15, category: 'Medication', image: 'https://img.joomcdn.net/f5f16d12de4c420c9748ce5a64e371ba3a141c6b_original.jpeg' },
      { id: '2', name: i18n.t('pharmacy.products.knee.name'), description: i18n.t('pharmacy.products.knee.desc'), price: 10, category: 'Equipment', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc7S_fXX34fxmsLhXV0hCRIOvX-xHiEQv8OQ&s' },
      { id: '3', name: i18n.t('pharmacy.products.bands.name'), description: i18n.t('pharmacy.products.bands.desc'), price: 2, category: 'Equipment', image: 'https://cdn.salla.sa/wKAXD/z15aKwu2ZEDE1EYAGiGd4iJlEO3ZmzyGimQuxpF2.png' },
      { id: '4', name: i18n.t('pharmacy.products.tens.name'), description: i18n.t('pharmacy.products.tens.desc'), price: 29.99, category: 'Treatment', image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRfBKoNlFaNHsb-tvEIF8X7vcRdhr6SZq0sPTGcH6SEzb3IXd55vHmzrN22EImBwBSwRqYlOaVErW7pnqoLYT3GQpy2P-O7bi4s_8EWF0tFqtn1z7ia_irUwjYWITqkVu-bPmsu1A&usqp=CAc' },
      { id: '5', name: i18n.t('pharmacy.products.cream.name'), description: i18n.t('pharmacy.products.cream.desc'), price: 14.99, category: 'Medication', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=200' },
      { id: '6', name: i18n.t('pharmacy.products.ultrasound.name'), description: i18n.t('pharmacy.products.ultrasound.desc'), price: 30, category: 'Treatment', image: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80&w=200' },
    ];

    let filtered = MOCK_PRODUCTS;
    if (categoryFilter && categoryFilter !== 'All') {                           //Filtering
      filtered = MOCK_PRODUCTS.filter(p => p.category === categoryFilter);
    }
    return filtered;             //return to pharmacy.tsx
  }
};
