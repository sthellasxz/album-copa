import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';

const dbName = 'appdata' // variavel que nao pode ser modificada
let db: SQLiteDBConnection | null = null// variavel que pode ser modificada
let initialized = false // variavel feita pra quando carregar o banco nao ter carregado
let initPromise: Promise<void> | null = null // trava a inicializacao pra nao rodar duas vezes em paralelo
const sqliteConnection = new SQLiteConnection(CapacitorSQLite)

async function ensureDatabase() {
    if (initialized && db) {         // se o banco ja ta inicializado ele so retorna e nn executa as tabelas pq ja ta carregado
        return
    }

    if (!initPromise) {
        initPromise = initDatabaseInternal().finally(() => {
            initPromise = null
        })
    }

    await initPromise
}

async function initDatabaseInternal() {
    if (!db) {
        if (Capacitor.getPlatform() === 'web') {
            await sqliteConnection.initWebStore() // necessario pro jeep-sqlite funcionar no navegador
        }
        db = await sqliteConnection.createConnection(dbName, false, 'no-encryption', 1, false) //  se nao tiver ele cria a conecção
    }

    await db.open()
    await db.execute( `CREATE TABLE IF NOT EXISTS usuario (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                senha TEXT NOT NULL
                );`,

    )

     await db.execute( `CREATE TABLE IF NOT EXISTS contato (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                email TEXT NOT NULL,
                telefone TEXT
                );`,

    )

    await db.execute( `CREATE TABLE IF NOT EXISTS figurinha (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                jogador TEXT NOT NULL,
                selecao TEXT NOT NULL,
                grupo TEXT,
                raridade TEXT NOT NULL DEFAULT 'comum',
                coletada INTEGER NOT NULL DEFAULT 0,
                favorite INTEGER NOT NULL DEFAULT 0,
                collected_at DATETIME
                );`,

    )

    await migrarColunasFigurinha()

    await db.execute( `CREATE TABLE IF NOT EXISTS conquista (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                descricao TEXT NOT NULL,
                icone TEXT NOT NULL,
                criterio_tipo TEXT NOT NULL,
                criterio_valor INTEGER NOT NULL DEFAULT 0
                );`,

    )

    await db.execute( `CREATE TABLE IF NOT EXISTS usuario_conquista (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                usuario_id INTEGER NOT NULL,
                conquista_id INTEGER NOT NULL,
                data_desbloqueio TEXT NOT NULL,
                UNIQUE(usuario_id, conquista_id)
                );`,

    )

    await seedFigurinhas()
    await seedConquistas()
    initialized = true
}

async function migrarColunasFigurinha() {
    const info = await db!.query(`PRAGMA table_info(figurinha);`)
    const colunas = (info.values || []).map((c: any) => c.name)

    if (!colunas.includes('favorite')) {
        await db!.execute(`ALTER TABLE figurinha ADD COLUMN favorite INTEGER NOT NULL DEFAULT 0;`)
    }
    if (!colunas.includes('collected_at')) {
        await db!.execute(`ALTER TABLE figurinha ADD COLUMN collected_at DATETIME;`)
    }
}

async function seedFigurinhas() {
    const contagem = await db!.query(`SELECT COUNT(*) as total FROM figurinha;`)
    const totalExistente = contagem.values?.[0]?.total ?? 0

    if (totalExistente > 0) {
        return
    }

    const figurinhasIniciais = [
        // Grupo A
        ['Igor Akinfeev', 'Rússia', 'A', 'brilhante'],
        ['Denis Cheryshev', 'Rússia', 'A', 'rara'],
        ['Fedor Smolov', 'Rússia', 'A', 'comum'],
        ['Salem Al-Dawsari', 'Arábia Saudita', 'A', 'brilhante'],
        ['Yasser Al-Shahrani', 'Arábia Saudita', 'A', 'rara'],
        ['Mohammed Al-Sahlawi', 'Arábia Saudita', 'A', 'comum'],
        ['Mohamed Salah', 'Egito', 'A', 'brilhante'],
        ['Mohamed Elneny', 'Egito', 'A', 'rara'],
        ['Essam El-Hadary', 'Egito', 'A', 'comum'],
        ['Luis Suárez', 'Uruguai', 'A', 'brilhante'],
        ['Edinson Cavani', 'Uruguai', 'A', 'rara'],
        ['Diego Godín', 'Uruguai', 'A', 'comum'],

        // Grupo B
        ['Cristiano Ronaldo', 'Portugal', 'B', 'brilhante'],
        ['Bernardo Silva', 'Portugal', 'B', 'rara'],
        ['Pepe', 'Portugal', 'B', 'comum'],
        ['Sergio Ramos', 'Espanha', 'B', 'brilhante'],
        ['Andrés Iniesta', 'Espanha', 'B', 'rara'],
        ['David De Gea', 'Espanha', 'B', 'comum'],
        ['Medhi Benatia', 'Marrocos', 'B', 'brilhante'],
        ['Nordin Amrabat', 'Marrocos', 'B', 'rara'],
        ['Younès Belhanda', 'Marrocos', 'B', 'comum'],
        ['Sardar Azmoun', 'Irã', 'B', 'brilhante'],
        ['Alireza Jahanbakhsh', 'Irã', 'B', 'rara'],
        ['Ashkan Dejagah', 'Irã', 'B', 'comum'],

        // Grupo C
        ['Kylian Mbappé', 'França', 'C', 'brilhante'],
        ['Antoine Griezmann', 'França', 'C', 'rara'],
        ['Paul Pogba', 'França', 'C', 'comum'],
        ['Tim Cahill', 'Austrália', 'C', 'brilhante'],
        ['Mile Jedinak', 'Austrália', 'C', 'rara'],
        ['Aaron Mooy', 'Austrália', 'C', 'comum'],
        ['Paolo Guerrero', 'Peru', 'C', 'brilhante'],
        ['André Carrillo', 'Peru', 'C', 'rara'],
        ['Christian Cueva', 'Peru', 'C', 'comum'],
        ['Christian Eriksen', 'Dinamarca', 'C', 'brilhante'],
        ['Kasper Schmeichel', 'Dinamarca', 'C', 'rara'],
        ['Yussuf Poulsen', 'Dinamarca', 'C', 'comum'],

        // Grupo D
        ['Lionel Messi', 'Argentina', 'D', 'brilhante'],
        ['Sergio Agüero', 'Argentina', 'D', 'rara'],
        ['Ángel Di María', 'Argentina', 'D', 'comum'],
        ['Gylfi Sigurðsson', 'Islândia', 'D', 'brilhante'],
        ['Aron Gunnarsson', 'Islândia', 'D', 'rara'],
        ['Hannes Þór Halldórsson', 'Islândia', 'D', 'comum'],
        ['Luka Modrić', 'Croácia', 'D', 'brilhante'],
        ['Ivan Rakitić', 'Croácia', 'D', 'rara'],
        ['Mario Mandžukić', 'Croácia', 'D', 'comum'],
        ['Ahmed Musa', 'Nigéria', 'D', 'brilhante'],
        ['Victor Moses', 'Nigéria', 'D', 'rara'],
        ['John Obi Mikel', 'Nigéria', 'D', 'comum'],

        // Grupo E
        ['Neymar', 'Brasil', 'E', 'brilhante'],
        ['Philippe Coutinho', 'Brasil', 'E', 'rara'],
        ['Thiago Silva', 'Brasil', 'E', 'comum'],
        ['Xherdan Shaqiri', 'Suíça', 'E', 'brilhante'],
        ['Granit Xhaka', 'Suíça', 'E', 'rara'],
        ['Stephan Lichtsteiner', 'Suíça', 'E', 'comum'],
        ['Keylor Navas', 'Costa Rica', 'E', 'brilhante'],
        ['Bryan Ruiz', 'Costa Rica', 'E', 'rara'],
        ['Joel Campbell', 'Costa Rica', 'E', 'comum'],
        ['Aleksandar Mitrović', 'Sérvia', 'E', 'brilhante'],
        ['Dušan Tadić', 'Sérvia', 'E', 'rara'],
        ['Nemanja Matić', 'Sérvia', 'E', 'comum'],

        // Grupo F
        ['Toni Kroos', 'Alemanha', 'F', 'brilhante'],
        ['Thomas Müller', 'Alemanha', 'F', 'rara'],
        ['Manuel Neuer', 'Alemanha', 'F', 'comum'],
        ['Javier Hernández', 'México', 'F', 'brilhante'],
        ['Hirving Lozano', 'México', 'F', 'rara'],
        ['Guillermo Ochoa', 'México', 'F', 'comum'],
        ['Emil Forsberg', 'Suécia', 'F', 'brilhante'],
        ['Andreas Granqvist', 'Suécia', 'F', 'rara'],
        ['Ola Toivonen', 'Suécia', 'F', 'comum'],
        ['Son Heung-min', 'Coreia do Sul', 'F', 'brilhante'],
        ['Ki Sung-yueng', 'Coreia do Sul', 'F', 'rara'],
        ['Koo Ja-cheol', 'Coreia do Sul', 'F', 'comum'],

        // Grupo G
        ['Kevin De Bruyne', 'Bélgica', 'G', 'brilhante'],
        ['Eden Hazard', 'Bélgica', 'G', 'rara'],
        ['Romelu Lukaku', 'Bélgica', 'G', 'comum'],
        ['Román Torres', 'Panamá', 'G', 'brilhante'],
        ['Gabriel Gómez', 'Panamá', 'G', 'rara'],
        ['Blas Pérez', 'Panamá', 'G', 'comum'],
        ['Wahbi Khazri', 'Tunísia', 'G', 'brilhante'],
        ['Ferjani Sassi', 'Tunísia', 'G', 'rara'],
        ['Youssef Msakni', 'Tunísia', 'G', 'comum'],
        ['Harry Kane', 'Inglaterra', 'G', 'brilhante'],
        ['Raheem Sterling', 'Inglaterra', 'G', 'rara'],
        ['Jordan Pickford', 'Inglaterra', 'G', 'comum'],

        // Grupo H
        ['Robert Lewandowski', 'Polônia', 'H', 'brilhante'],
        ['Grzegorz Krychowiak', 'Polônia', 'H', 'rara'],
        ['Jan Bednarek', 'Polônia', 'H', 'comum'],
        ['Sadio Mané', 'Senegal', 'H', 'brilhante'],
        ['Kalidou Koulibaly', 'Senegal', 'H', 'rara'],
        ['Idrissa Gueye', 'Senegal', 'H', 'comum'],
        ['James Rodríguez', 'Colômbia', 'H', 'brilhante'],
        ['Radamel Falcao', 'Colômbia', 'H', 'rara'],
        ['Juan Cuadrado', 'Colômbia', 'H', 'comum'],
        ['Shinji Kagawa', 'Japão', 'H', 'brilhante'],
        ['Keisuke Honda', 'Japão', 'H', 'rara'],
        ['Maya Yoshida', 'Japão', 'H', 'comum'],
    ]

    const query = `INSERT INTO figurinha (jogador, selecao, grupo, raridade) VALUES (?,?,?,?);`
    for (const [jogador, selecao, grupo, raridade] of figurinhasIniciais) {
        await db!.run(query, [jogador, selecao, grupo, raridade])
    }
}

async function seedConquistas() {
    const contagem = await db!.query(`SELECT COUNT(*) as total FROM conquista;`)
    const totalExistente = contagem.values?.[0]?.total ?? 0

    if (totalExistente > 0) {
        return
    }

    const conquistasIniciais = [
        ['Primeira Figurinha', 'Colete sua primeira figurinha', 'starOutline', 'total', 1],
        ['Iniciante', 'Colete 10 figurinhas', 'ribbonOutline', 'total', 10],
        ['Colecionador', 'Colete 25 figurinhas', 'trophyOutline', 'total', 25],
        ['Álbum em Construção', 'Colete 50 figurinhas', 'constructOutline', 'total', 50],
        ['Caçador de Raras', 'Colete 5 figurinhas raras', 'diamondOutline', 'raras', 5],
        ['Especialista em Raras', 'Colete 15 figurinhas raras', 'diamond', 'raras', 15],
        ['Brilho Inicial', 'Colete 3 figurinhas brilhantes', 'sparklesOutline', 'brilhantes', 3],
        ['Mestre das Brilhantes', 'Colete 10 figurinhas brilhantes', 'sparkles', 'brilhantes', 10],
        ['Álbum Quase Completo', 'Complete 80% do álbum', 'flagOutline', 'percentual', 80],
        ['Campeão da Copa', 'Complete 100% do álbum', 'trophy', 'percentual', 100],
        ['Seleção Completa', 'Colete todas as figurinhas de pelo menos uma seleção', 'shieldCheckmarkOutline', 'selecao_completa', 1],
    ]

    const query = `INSERT INTO conquista (nome, descricao, icone, criterio_tipo, criterio_valor) VALUES (?,?,?,?,?);`
    for (const conquista of conquistasIniciais) {
        await db!.run(query, conquista)
    }
}

function getDb() {
    if(!db) {
        throw new Error('Banco de dados ainda nao incializado')
    
    }
    return db
}

    export async function initDatabase() {
        try{
            await ensureDatabase()
        } catch (error) {
            console.error('Erro ao iniciar DB', error )
            throw error 
        }
    }

export async function addUsuario(nome: string, email: string, senha: string) {    // aqui
// ele vai adicionar oq cada um deve ser e se o usuario quiser falar a meu nome é tal ,  e pra isso que a funcao serve
    await ensureDatabase()
    const query = `INSERT INTO usuario (nome, email, senha) VALUES (?,?,?);`
    await getDb().run( query, [nome, email, senha])
}

export async function listUsuario() {
    await ensureDatabase()
    const result = await getDb().query(`SELECT * FROM usuario ;`) // funcao para listar todos os campos da tabela
    return result.values || []

}

export async function deleteusuarioByid(id: number){
    await ensureDatabase()
    const query = `DELETE FROM usuario where id = ?`;  // função para deletar algum campo da tabela
    return await getDb().run(query, [id]);
}
export async function uptadeUsuario(id: number, nome: string, email: string, senha: string,){
        await ensureDatabase()
       const query = `UPDATE usuario SET nome = ?, email = ?, senha = ? WHERE id = ?;`            // atualizar algum campo da tabela
    await getDb().run( query, [nome, email, senha, id])

}
export async function findusuarioById(id: number){
    await ensureDatabase()
    const query = `SELECT * FROM usuario where id = ? `  // listar um campo especifico da tabela
    const result = await getDb().query(query, [id])
    return result.values || []
}

export async function findusuarioByEmail(email: string){
    await ensureDatabase()
    const query = `SELECT * FROM usuario where email = ? `
    const result = await getDb().query(query, [email])
    return result.values || []
}

export async function realizarlogin(email: string, senha:string){
    await ensureDatabase()
    const query = `SELECT * FROM usuario where email = ? and senha = ? `  // listar um campo especifico da tabela
    const result = await getDb().query(query, [email, senha ])
    return result.values || []
}







export async function addContato(nome: string, email: string, telefone: string) {    // aqui 
// ele vai adicionar oq cada um deve ser e se o usuario quiser falar a meu nome é tal ,  e pra isso que a funcao serve 
    await ensureDatabase()
    const query = `INSERT INTO contato (nome, email, telefone) VALUES (?,?,?);`
    await getDb().run( query, [nome, email, telefone])
}

export async function findcontatooById(id: number){
    await ensureDatabase()
    const query = `SELECT * FROM contato where id = ? `  // listar um campo especifico da tabela
    const result = await getDb().query(query, [id])
    return result.values || []
}

export async function updateContato(id: number, nome: string, email: string, telefone: string){
        await ensureDatabase()
       const query = `UPDATE contato SET nome = ?, email = ?, telefone = ? WHERE id = ?;`            // atualizar algum campo da tabela
    await getDb().run( query, [nome, email, telefone, id])

}

export async function deleteContatoById(id: number){
    await ensureDatabase()
    const query = `DELETE FROM contato where id = ?`;  // função para deletar algum campo da tabela 
    return await getDb().run(query, [id]);
}

export async function listContatos() {
    await ensureDatabase()
    const result = await getDb().query(`SELECT * FROM contato ;`) // funcao para listar todos os campos da tabela
    return result.values || []

}

export async function listFigurinhas(busca: string, status: 'todas' | 'coletadas' | 'pendentes', apenasFavoritas = false) {
    await ensureDatabase()
    let query = `SELECT * FROM figurinha WHERE 1=1`
    const params: any[] = []

    if (busca) {
        query += ` AND (jogador LIKE ? OR selecao LIKE ?)`
        params.push(`%${busca}%`, `%${busca}%`)
    }

    if (status === 'coletadas') {
        query += ` AND coletada = 1`
    } else if (status === 'pendentes') {
        query += ` AND coletada = 0`
    }

    if (apenasFavoritas) {
        query += ` AND favorite = 1`
    }

    query += ` ORDER BY selecao, jogador`

    const result = await getDb().query(query, params)
    return result.values || []
}

export async function toggleFavorito(id: number, favorito: boolean) {
    await ensureDatabase()
    const query = `UPDATE figurinha SET favorite = ? WHERE id = ?;`
    await getDb().run(query, [favorito ? 1 : 0, id])
}

export async function listUltimasColetas(ordem: 'recentes' | 'antigas' = 'recentes', limite = 10) {
    await ensureDatabase()
    const direcao = ordem === 'recentes' ? 'DESC' : 'ASC'
    const query = `SELECT * FROM figurinha WHERE coletada = 1 AND collected_at IS NOT NULL ORDER BY collected_at ${direcao} LIMIT ${limite};`
    const result = await getDb().query(query)
    return result.values || []
}

export async function obterEstatisticas() {
    await ensureDatabase()
    const total = await getDb().query(`SELECT COUNT(*) as total FROM figurinha;`)
    const coletadas = await getDb().query(`SELECT COUNT(*) as total FROM figurinha WHERE coletada = 1;`)
    const raras = await getDb().query(`SELECT COUNT(*) as total FROM figurinha WHERE coletada = 1 AND raridade = 'rara';`)
    const brilhantes = await getDb().query(`SELECT COUNT(*) as total FROM figurinha WHERE coletada = 1 AND raridade = 'brilhante';`)

    const totalCadastradas = total.values?.[0]?.total ?? 0
    const totalColetadas = coletadas.values?.[0]?.total ?? 0

    return {
        totalCadastradas,
        totalColetadas,
        totalFaltantes: totalCadastradas - totalColetadas,
        totalRaras: raras.values?.[0]?.total ?? 0,
        totalBrilhantes: brilhantes.values?.[0]?.total ?? 0,
        percentual: totalCadastradas ? (totalColetadas / totalCadastradas) * 100 : 0
    }
}

const PONTOS_POR_RARIDADE: Record<string, number> = { comum: 1, rara: 5, brilhante: 10 }

const NIVEIS_RANKING = [
    { nome: 'Bronze', min: 0 },
    { nome: 'Prata', min: 101 },
    { nome: 'Ouro', min: 251 },
    { nome: 'Diamante', min: 501 },
]

export async function obterRanking() {
    await ensureDatabase()
    const result = await getDb().query(`SELECT raridade, COUNT(*) as total FROM figurinha WHERE coletada = 1 GROUP BY raridade;`)

    let pontos = 0
    for (const linha of result.values || []) {
        pontos += (PONTOS_POR_RARIDADE[linha.raridade] || 0) * linha.total
    }

    let nivelAtualIndex = 0
    for (let i = 0; i < NIVEIS_RANKING.length; i++) {
        if (pontos >= NIVEIS_RANKING[i].min) {
            nivelAtualIndex = i
        }
    }

    const nivelAtual = NIVEIS_RANKING[nivelAtualIndex]
    const proximoNivel = NIVEIS_RANKING[nivelAtualIndex + 1] || null
    const progresso = proximoNivel
        ? (pontos - nivelAtual.min) / (proximoNivel.min - nivelAtual.min)
        : 1

    return {
        pontos,
        nivel: nivelAtual.nome,
        proximoNivel: proximoNivel?.nome ?? null,
        progresso: Math.min(Math.max(progresso, 0), 1)
    }
}

export async function toggleColetada(id: number, coletada: boolean) {
    await ensureDatabase()
    if (coletada) {
        const query = `UPDATE figurinha SET coletada = 1, collected_at = ? WHERE id = ?;`
        await getDb().run(query, [new Date().toISOString(), id])
    } else {
        const query = `UPDATE figurinha SET coletada = 0, collected_at = NULL WHERE id = ?;`
        await getDb().run(query, [id])
    }
}

export async function deleteFigurinhaById(id: number) {
    await ensureDatabase()
    const query = `DELETE FROM figurinha WHERE id = ?;`
    return await getDb().run(query, [id])
}

export async function resumoAlbum() {
    await ensureDatabase()
    const total = await getDb().query(`SELECT COUNT(*) as total FROM figurinha;`)
    const coletadas = await getDb().query(`SELECT COUNT(*) as total FROM figurinha WHERE coletada = 1;`)
    const totalCount = total.values?.[0]?.total ?? 0
    const coletadasCount = coletadas.values?.[0]?.total ?? 0
    return {
        total: totalCount,
        coletadas: coletadasCount,
        pendentes: totalCount - coletadasCount
    }
}

export async function recalcularConquistas(usuarioId: number) {
    await ensureDatabase()

    const totalResult = await getDb().query(`SELECT COUNT(*) as total FROM figurinha;`)
    const totalFigurinhas = totalResult.values?.[0]?.total ?? 0

    const coletadasResult = await getDb().query(`SELECT COUNT(*) as total FROM figurinha WHERE coletada = 1;`)
    const totalColetadas = coletadasResult.values?.[0]?.total ?? 0

    const rarasResult = await getDb().query(`SELECT COUNT(*) as total FROM figurinha WHERE coletada = 1 AND raridade = 'rara';`)
    const totalRaras = rarasResult.values?.[0]?.total ?? 0

    const brilhantesResult = await getDb().query(`SELECT COUNT(*) as total FROM figurinha WHERE coletada = 1 AND raridade = 'brilhante';`)
    const totalBrilhantes = brilhantesResult.values?.[0]?.total ?? 0

    const percentual = totalFigurinhas ? (totalColetadas / totalFigurinhas) * 100 : 0

    const porSelecaoResult = await getDb().query(
        `SELECT selecao, COUNT(*) as total, SUM(coletada) as coletadas FROM figurinha GROUP BY selecao;`
    )
    const selecaoCompleta = (porSelecaoResult.values || []).some((s: any) => s.total > 0 && s.coletadas === s.total)

    const conquistasResult = await getDb().query(`SELECT * FROM conquista;`)

    for (const c of conquistasResult.values || []) {
        let atingida = false

        if (c.criterio_tipo === 'total') atingida = totalColetadas >= c.criterio_valor
        else if (c.criterio_tipo === 'raras') atingida = totalRaras >= c.criterio_valor
        else if (c.criterio_tipo === 'brilhantes') atingida = totalBrilhantes >= c.criterio_valor
        else if (c.criterio_tipo === 'percentual') atingida = percentual >= c.criterio_valor
        else if (c.criterio_tipo === 'selecao_completa') atingida = selecaoCompleta

        if (atingida) {
            await getDb().run(
                `INSERT OR IGNORE INTO usuario_conquista (usuario_id, conquista_id, data_desbloqueio) VALUES (?, ?, ?);`,
                [usuarioId, c.id, new Date().toISOString()]
            )
        }
    }
}

export async function listConquistasComStatus(usuarioId: number) {
    await ensureDatabase()
    const query = `
        SELECT c.id, c.nome, c.descricao, c.icone, c.criterio_tipo, c.criterio_valor,
               uc.data_desbloqueio,
               CASE WHEN uc.id IS NULL THEN 0 ELSE 1 END as desbloqueada
        FROM conquista c
        LEFT JOIN usuario_conquista uc ON uc.conquista_id = c.id AND uc.usuario_id = ?
        ORDER BY c.id;
    `
    const result = await getDb().query(query, [usuarioId])
    return result.values || []
}