import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import type { Product } from "../../Lungutienda-frontend/src/types.js";

const app = express();
const PORT = 3000;

//listado productos
export const products: Product[] = [
    { id: 1, name: "Camiseta Unboxing", description: "Camiseta negra con diseño retro de unboxing.", price: 19.99, category: "Ropa", stock: 50, imageUrl: "https://placehold.co/200x200?text=Camiseta" },
    { id: 2, name: "Taza Bug Hunter", description: "Taza blanca con mensaje para programadores.", price: 12.50, category: "Cocina", stock: 30, imageUrl: "https://placehold.co/200x200?text=Taza" },
    { id: 3, name: "Funda Dark Mode", description: "Funda para móvil con diseño minimalista.", price: 15.00, category: "Accesorios", stock: 20, imageUrl: "https://placehold.co/200x200?text=Funda" },
    { id: 4, name: "Sudadera npm ci", description: "Sudadera gris con eslogan de desarrollo.", price: 35.00, category: "Ropa", stock: 15, imageUrl: "https://placehold.co/200x200?text=Sudadera" },
    { id: 5, name: "Sticker Pack Dev", description: "Set de 10 stickers con iconos tech.", price: 5.99, category: "Papelería", stock: 100, imageUrl: "https://placehold.co/200x200?text=Stickers" }
];

app.use(cors());

app.use(express.json());

app.listen(PORT, () => {
    console.log(`Server started on port http://localhost:${PORT}`);

});

app.get("/", (req: Request, res: Response) => {
    res.send("Backend de la tienda funcionando!");
});

app.get("/api/hello", (req: Request, res: Response) => {
    res.json({ message: "Hola desde el backend manin!" });
});

app.get("/api/products", (req: Request, res: Response) => {
    res.json(products);
});