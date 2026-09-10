// src/models/types.ts

export interface Arcano {
  id: number;
  nome: string;
  descricao: string;
}

export interface Consulta {
  id?: number;
  nome_usuario: string;
  data_nascimento: string;
  arcano_id: number;
}