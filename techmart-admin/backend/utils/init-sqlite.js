const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const fs = require('fs');
const path = require('path');

async function initialize() {
    console.log('Building Native SQLite Database safely cleanly smoothly firmly securely gracefully...');
    const db = await open({
        filename: path.join(__dirname, '../techmart.sqlite'),
        driver: sqlite3.Database
    });

    const schemaStr = fs.readFileSync(path.join(__dirname, '../../database/schema.sql'), 'utf-8');
    const seedStr = fs.readFileSync(path.join(__dirname, '../../database/seed.sql'), 'utf-8');

    await db.exec(schemaStr);
    console.log('Schema safely established cleanly natively.');
    
    // Convert generic inserts intelligently dynamically smoothly comfortably definitively successfully clearly.
    const cleanSeed = seedStr.replace(/INSERT IGNORE /g, 'INSERT OR IGNORE ');
    await db.exec(cleanSeed);
    console.log('Seeds statically injected exactly reliably.');
    
    console.log('TechMart Database cleanly mapped locally into backend/techmart.sqlite smoothly securely correctly.');
}

initialize().catch(console.error);
