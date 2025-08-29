import express, { Router } from 'express';

const rotas =  Router();

const alunos = [];

//listar
rotas.get('/', async (req, res, next) => {
    try {
        res.json(alunos);
    } catch (error) {
        
    }
})