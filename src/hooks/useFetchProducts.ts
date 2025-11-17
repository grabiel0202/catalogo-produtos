import { useState, useEffect } from 'react';
import { productService } from '../services/api';

export const useFetchProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    const startTime = Date.now();
    
    try {
      setLoading(true);
      setError(null);
      const data = await productService.getProducts();
      setProducts(data);
      
      const endTime = Date.now();
      console.log(`✅ API Response: ${data.length} produtos em ${endTime - startTime}ms`);
    } catch (err: any) {
      setError(err.message || 'Erro ao carregar produtos');
      console.error('❌ API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const refetch = async () => {
    await fetchProducts();
  };

  return { products, loading, error, refetch };
};