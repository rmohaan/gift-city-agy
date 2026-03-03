import fs from 'fs/promises'
import path from 'path'

const dbPath = path.join(process.cwd(), 'src/lib/db.json')

export async function getDb() {
    const data = await fs.readFile(dbPath, 'utf8')
    return JSON.parse(data)
}

export async function saveDb(data: any) {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf8')
}
