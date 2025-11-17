import * as SQLite from 'expo-sqlite';

// Abre ou cria o banco de dados
const db = SQLite.openDatabase('ecommerce.db');

// Inicializa as tabelas
export const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      // Tabela do carrinho
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS cart (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          product_id INTEGER UNIQUE,
          product_data TEXT,
          quantity INTEGER DEFAULT 1,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );`,
        [],
        () => console.log('✅ Tabela cart criada/com verificada'),
        (_, error) => {
          console.log('❌ Erro ao criar tabela cart:', error);
          return false;
        }
      );

      // Tabela de favoritos
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS favorites (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          product_id INTEGER UNIQUE,
          product_data TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );`,
        [],
        () => console.log('✅ Tabela favorites criada/com verificada'),
        (_, error) => {
          console.log('❌ Erro ao criar tabela favorites:', error);
          return false;
        }
      );
    });
  });
};

// Função auxiliar para executar SQL
export const executeSql = (sql: string, params: any[] = []): Promise<any> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        sql,
        params,
        (_, result) => resolve(result),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};