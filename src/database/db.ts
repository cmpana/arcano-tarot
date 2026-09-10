// src/database/db.ts
import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

export async function iniciarBanco(): Promise<Database> {
  
    const db = await open({
        filename: './tarot.db',
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS arcanos (
            id INTEGER PRIMARY KEY,
            nome TEXT,
            descricao TEXT
        );
        
        CREATE TABLE IF NOT EXISTS consultas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome_usuario TEXT,
            data_nascimento TEXT,
            arcano_id INTEGER,
            FOREIGN KEY (arcano_id) REFERENCES arcanos(id)
        );
    `);

   const count = await db.get(`SELECT COUNT(*) as total FROM arcanos`);
    if (count.total === 0) {
        await db.exec(`
            INSERT INTO arcanos (id, nome, descricao) VALUES
            (1, 'O Mago', 'Ação, criatividade, poder de manifestação e novos potenciais.'),
            (2, 'A Sacerdotisa', 'Intuição, sabedoria interior, mistério e o subconsciente.'),
            (3, 'A Imperatriz', 'Abundância, fertilidade, nutrição, natureza e criatividade.'),
            (4, 'O Imperador', 'Estrutura, estabilidade, autoridade, lógica e poder paterno.'),
            (5, 'O Hierofante', 'Tradição, espiritualidade, crenças, educação e conformidade.'),
            (6, 'Os Enamorados', 'Amor, relacionamentos, escolhas, alinhamento de valores e união.'),
            (7, 'O Carro', 'Controle, força de vontade, vitória, determinação e ação.'),
            (8, 'A Justiça', 'Equilíbrio, verdade, lei, causa e efeito, e integridade.'),
            (9, 'O Eremita', 'Introspecção, busca interior, solidão guiada e sabedoria profunda.'),
            (10, 'A Roda da Fortuna', 'Ciclos, destino, mudanças, sorte e pontos de virada.'),
            (11, 'A Força', 'Coragem, persuasão, influência, compaixão e força interior.'),
            (12, 'O Enforcado', 'Pausa, entrega, desapego, novas perspectivas e sacrifício.'),
            (13, 'A Morte', 'Finais, transições, transformações profundas e libertação.'),
            (14, 'A Temperança', 'Equilíbrio, moderação, paciência, propósito e alquimia interior.'),
            (15, 'O Diabo', 'Paixão, instintos fortes, apegos materiais e sombras.'),
            (16, 'A Torre', 'Mudança repentina, revelação, quebra de estruturas e despertar.'),
            (17, 'A Estrela', 'Esperança, fé, inspiração, propósito e cura espiritual.'),
            (18, 'A Lua', 'Ilusão, medo, ansiedade, intuição profunda e o inconsciente.'),
            (19, 'O Sol', 'Alegria, sucesso, vitalidade, clareza e autoexpressão.'),
            (20, 'O Julgamento', 'Renascimento, chamado interior, absolvição e despertar.'),
            (21, 'O Mundo', 'Conclusão, integração, viagem, realização e completude.'),
            (22, 'O Louco', 'Novos começos, espontaneidade, um salto de fé e inocência.');
        `);
    }

    return db;
}