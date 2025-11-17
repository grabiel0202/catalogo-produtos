import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { LogBox } from 'react-native';

// Ignora warnings específicos para melhor performance
LogBox.ignoreLogs([
  'AsyncStorage has been extracted',
  'VirtualizedLists should never be nested',
]);

export default function RootLayout() {
  // Preload de recursos (melhora performance)
  useEffect(() => {
    // Pré-carrega estratégias de performance
    const preloadStrategy = () => {
      // Pré-conecta com APIs externas para melhor performance
      if (typeof document !== 'undefined') {
        // Pré-conexão com APIs (melhora LCP)
        const preconnectLinks = [
          { rel: 'preconnect', href: 'https://fakestoreapi.com' },
          { rel: 'preconnect', href: 'https://fakestoreapi.com/img' },
          { rel: 'dns-prefetch', href: 'https://fakestoreapi.com' },
        ];
        
        preconnectLinks.forEach(link => {
          const element = document.createElement('link');
          element.rel = link.rel;
          element.href = link.href;
          document.head.appendChild(element);
        });

        // Adiciona meta tags para SEO - CORRIGIDO para acessibilidade
        const metaTags = [
          { name: 'description', content: 'Sistema de catálogo de produtos com carrinho e favoritos. Encontre eletrônicos, joias, roupas e mais com os melhores preços!' },
          { name: 'viewport', content: 'width=device-width, initial-scale=1' }, // REMOVIDO maximum-scale=1 para melhor acessibilidade
          { name: 'theme-color', content: '#007bff' },
        ];

        metaTags.forEach(meta => {
          // Verifica se a meta tag já existe
          const existingMeta = document.querySelector(`meta[name="${meta.name}"]`);
          if (!existingMeta) {
            const element = document.createElement('meta');
            element.name = meta.name;
            element.content = meta.content;
            document.head.appendChild(element);
          }
        });

        // Define o título da página
        document.title = 'Catálogo de Produtos - Loja Mobile';

        // Adiciona lang attribute para acessibilidade
        const htmlElement = document.querySelector('html');
        if (htmlElement && !htmlElement.getAttribute('lang')) {
          htmlElement.setAttribute('lang', 'pt-BR');
        }
      }
    };

    // Estratégia de lazy loading
    const lazyLoadStrategy = () => {
      if (typeof document !== 'undefined') {
        // Otimiza o parsing crítico
        const criticalCSS = `
          .critical-loading { 
            opacity: 1 !important; 
            transition: opacity 0.3s ease-in-out; 
          }
        `;
        const style = document.createElement('style');
        style.textContent = criticalCSS;
        document.head.appendChild(style);
      }
    };

    // Execute as estratégias
    preloadStrategy();
    lazyLoadStrategy();

    // Cleanup function
    return () => {
      // Remove as meta tags adicionadas para evitar duplicação
      if (typeof document !== 'undefined') {
        const addedMetaTags = document.querySelectorAll('meta[name="description"], meta[name="theme-color"]');
        addedMetaTags.forEach(tag => {
          if (tag.parentNode) {
            tag.parentNode.removeChild(tag);
          }
        });
      }
    };
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade', // Animação mais suave e performática
        contentStyle: {
          backgroundColor: '#f5f5f5', // Cor de fundo consistente
        },
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{
          animation: 'none', // Tela inicial sem animação para FCP mais rápido
        }} 
      />
      <Stack.Screen name="home" />
      <Stack.Screen name="products" />
      <Stack.Screen name="product-detail" />
      <Stack.Screen name="cart" />
      <Stack.Screen name="favorites" />
    </Stack>
  );
}