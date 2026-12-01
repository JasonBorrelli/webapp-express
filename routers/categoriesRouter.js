import express from "express";
import prisma from "../libs/prismaClient.js";

const router = express.Router()// Rotte per le categorie


router.get('/', async (req, res) =>{
    const categories = await prisma.category.findMany({
        select: {
            id: true,
            name: true,
        }
    });

    res.json(categories)
})

export default router;


