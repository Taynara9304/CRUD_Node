import express from 'express';
import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rotas = express.Router();
const filePath = path.join(__dirname, "..", "dados", "alunos.json");

// Criar diretório se não existir
function garantirDiretorio() {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function lerArquivo() {
    garantirDiretorio();
    
    if (!fs.existsSync(filePath)) {
        return [];
    }

    try {
        const dados = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(dados || "[]");
    } catch (error) {
        return [];
    }
}

function salvarAlunos(alunos) {
    garantirDiretorio();
    fs.writeFileSync(filePath, JSON.stringify(alunos, null, 2));
}

//listar
rotas.get('/', (req, res) => {
    res.json(lerArquivo());
});

//criar novo usuário
rotas.post('/', (req, res) => {
    const alunos = lerArquivo();

    const novoAluno = {
        id: alunos.length + 1,
        ...req.body  
    }

    alunos.push(novoAluno);

    salvarAlunos(alunos);

    res.status(201).json(novoAluno);
});

//editar usuário
rotas.put('/:id', (req, res) => {
    let alunos = lerArquivo();
    const id = parseInt(req.params.id);
    const index = alunos.findIndex((a) => a.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Aluno não encontrado' });
    }

    alunos[index] = { ...alunos[index], ...req.body };

    salvarAlunos(alunos);

    res.json(alunos[index]);
});

// excluir usuário
rotas.delete('/:id', (req, res) => {
    let alunos = lerArquivo();

    const id = parseInt(req.params.id);

    alunos = alunos.filter((a) => a.id !== id);
    salvarAlunos(alunos);
    res.status(204).send();
})


export default rotas;