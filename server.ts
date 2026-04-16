import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

const db = new Database("delivery.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS deliveries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    estado TEXT,
    cidade TEXT,
    cliente TEXT,
    codigo_cliente TEXT,
    endereco TEXT,
    informacoes TEXT,
    status TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Migration: Add new columns if they don't exist
try {
  db.exec("ALTER TABLE deliveries ADD COLUMN fotos TEXT");
} catch (e) {}
try {
  db.exec("ALTER TABLE deliveries ADD COLUMN nome_chapa TEXT");
} catch (e) {}
try {
  db.exec("ALTER TABLE deliveries ADD COLUMN telefone_chapa TEXT");
} catch (e) {}
try {
  db.exec("ALTER TABLE deliveries ADD COLUMN valor_fardo TEXT");
} catch (e) {}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // API Routes
  app.get("/api/deliveries", (req, res) => {
    const { search } = req.query;
    let query = "SELECT * FROM deliveries";
    const params: any[] = [];

    if (search) {
      query += ` WHERE 
        codigo_cliente LIKE ? OR 
        cidade LIKE ? OR 
        estado LIKE ? OR
        endereco LIKE ? OR 
        nome_chapa LIKE ? OR
        cliente LIKE ?`;
      const searchParam = `%${search}%`;
      params.push(searchParam, searchParam, searchParam, searchParam, searchParam, searchParam);
    }

    query += " ORDER BY created_at DESC";
    
    try {
      const rows = db.prepare(query).all(...params);
      // Parse fotos JSON string back to array
      const processedRows = rows.map((row: any) => ({
        ...row,
        fotos: row.fotos ? JSON.parse(row.fotos) : []
      }));
      res.json(processedRows);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar dados" });
    }
  });

  app.post("/api/deliveries", (req, res) => {
    const { estado, cidade, cliente, codigo_cliente, endereco, informacoes, status, fotos, nome_chapa, telefone_chapa, valor_fardo } = req.body;
    
    try {
      const stmt = db.prepare(`
        INSERT INTO deliveries (estado, cidade, cliente, codigo_cliente, endereco, informacoes, status, fotos, nome_chapa, telefone_chapa, valor_fardo)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const result = stmt.run(estado, cidade, cliente, codigo_cliente, endereco, informacoes, status, JSON.stringify(fotos || []), nome_chapa, telefone_chapa, valor_fardo);
      res.json({ id: result.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: "Erro ao salvar dados" });
    }
  });

  app.put("/api/deliveries/:id", (req, res) => {
    const { id } = req.params;
    const { estado, cidade, cliente, codigo_cliente, endereco, informacoes, status, fotos, nome_chapa, telefone_chapa, valor_fardo } = req.body;
    
    try {
      const stmt = db.prepare(`
        UPDATE deliveries 
        SET estado = ?, cidade = ?, cliente = ?, codigo_cliente = ?, endereco = ?, informacoes = ?, status = ?, fotos = ?, nome_chapa = ?, telefone_chapa = ?, valor_fardo = ?
        WHERE id = ?
      `);
      const result = stmt.run(estado, cidade, cliente, codigo_cliente, endereco, informacoes, status, JSON.stringify(fotos || []), nome_chapa, telefone_chapa, valor_fardo, id);
      
      if (result.changes > 0) {
        res.json({ success: true });
      } else {
        res.status(404).json({ error: "Entrega não encontrada" });
      }
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar dados" });
    }
  });

  app.delete("/api/deliveries/:id", (req, res) => {
    const { id } = req.params;
    
    try {
      const stmt = db.prepare("DELETE FROM deliveries WHERE id = ?");
      const result = stmt.run(id);
      
      if (result.changes > 0) {
        res.json({ success: true });
      } else {
        res.status(404).json({ error: "Entrega não encontrada" });
      }
    } catch (error) {
      res.status(500).json({ error: "Erro ao excluir dados" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
