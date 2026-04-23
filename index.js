#!/usr/bin/env node
const BaileysLoader = require('./baileys-loader');
const UpdateManager = require('./update-manager');
const config = require('./config');

async function main() {
    console.log('╔═══════════════════════════════════════╗');
    console.log('║     BAILEYS MANAGER v1.0              ║');
    console.log('║     By HeriKeyzenlocker               ║');
    console.log('║     Banjaran Sudom                    ║');
    console.log('╚═══════════════════════════════════════╝');
    
    const loader = new BaileysLoader();
    const updater = new UpdateManager();
    
    const args = process.argv.slice(2);
    
    if (args[0] === 'update') {
        await updater.autoUpdate();
        return;
    }
    
    if (args[0] === 'switch' && args[1]) {
        await updater.switchVersion(args[1]);
        return;
    }
    
    const baileys = await loader.load(args[0] || null);
    console.log('🔥 Baileys siap dipake!');
    console.log('📦 Versi aktif:', config.activeVersion);
    
    const { default: makeWASocket, useMultiFileAuthState } = baileys;
    console.log('✅ makeWASocket dan useMultiFileAuthState siap digunakan');
}

main().catch(console.error);
