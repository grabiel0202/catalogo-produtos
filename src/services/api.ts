const API_BASE_URL = 'https://fakestoreapi.com';

// Função auxiliar para fazer requests
const makeRequest = async (endpoint: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    throw new Error('Erro de conexão');
  }
};

export const productService = {
  getProducts: async (): Promise<any[]> => {
    try {
      return await makeRequest('/products');
    } catch (error) {
      throw new Error('Erro ao carregar produtos');
    }
  },

  getProductById: async (id: number): Promise<any> => {
    try {
      return await makeRequest(`/products/${id}`);
    } catch (error) {
      throw new Error('Erro ao carregar produto');
    }
  },

  getProductsByCategory: async (category: string): Promise<any[]> => {
    try {
      return await makeRequest(`/products/category/${category}`);
    } catch (error) {
      throw new Error('Erro ao carregar produtos da categoria');
    }
  },

  getCategories: async (): Promise<string[]> => {
    try {
      return await makeRequest('/products/categories');
    } catch (error) {
      throw new Error('Erro ao carregar categorias');
    }
  },
};