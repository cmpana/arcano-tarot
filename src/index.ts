// src/index.ts
import inquirer from 'inquirer';
import { iniciarBanco } from './database/db';
import { calcularArcanoPessoal } from './utils/calculo';
import { Arcano } from './models/types';

async function main() {
    console.log("Iniciando o sistema...");
    const db = await iniciarBanco();

    while (true) {
        const { opcao } = await inquirer.prompt([
            {
                type: 'list',
                name: 'opcao',
                message: 'O que você deseja fazer?',
                choices: [
                    '1. Descobrir meu Arcano Pessoal',
                    '2. Ver histórico de consultas',
                    '3. Sair'
                ]
            }
        ]);

        if (opcao === '3. Sair') {
            console.log("Até a próxima!");
            break;
        }

        if (opcao === '1. Descobrir meu Arcano Pessoal') {
            const respostas = await inquirer.prompt([
                { type: 'input', name: 'nome', message: 'Qual o seu nome?' },
                { type: 'input', name: 'data', message: 'Data de nascimento (DD/MM/AAAA):' }
            ]);

            const numeroArcano = calcularArcanoPessoal(respostas.data);
            
            const carta = await db.get<Arcano>('SELECT * FROM arcanos WHERE id = ?', numeroArcano);

            if (carta) {
                console.log(`\n======================================`);
                console.log(`🌟 ${respostas.nome}, seu Arcano Pessoal é: ${carta.nome} (Carta ${carta.id})`);
                console.log(`📖 Significado: ${carta.descricao}`);
                console.log(`======================================\n`);

                // Persistência: salva a consulta no banco!
                await db.run(
                    'INSERT INTO consultas (nome_usuario, data_nascimento, arcano_id) VALUES (?, ?, ?)',
                    [respostas.nome, respostas.data, carta.id]
                );
            } else {
                console.log(`\nCarta ${numeroArcano} ainda não foi cadastrada no banco de dados!\n`);
            }
        }

        if (opcao === '2. Ver histórico de consultas') {
            const historico = await db.all(`
                SELECT c.nome_usuario, c.data_nascimento, a.nome as nome_carta 
                FROM consultas c
                JOIN arcanos a ON c.arcano_id = a.id
            `);

            console.log(`\n--- HISTÓRICO DE CONSULTAS ---`);
            historico.forEach((h: any) => {
                console.log(`👤 ${h.nome_usuario} (${h.data_nascimento}) -> Tirou: ${h.nome_carta}`);
            });
            console.log(`------------------------------\n`);
        }
    }
}

main();