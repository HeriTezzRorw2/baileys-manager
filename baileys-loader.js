const path = require('path');
const UpdateManager = require('./update-manager');

class BaileysLoader {
    constructor() {
        this.updater = new UpdateManager();
        this.baileys = null;
    }

    async load(version = null) {
        const versionToLoad = version || this.updater.config.activeVersion;
        let baileysPath;
        
        if (versionToLoad === 'fork') {
            baileysPath = path.join(__dirname, 'forks', 'custom-baileys');
        } else {
            await this.updater.installVersion(versionToLoad);
            baileysPath = path.join(__dirname, 'versions', `v${versionToLoad}`, 'node_modules', '@whiskeysockets', 'baileys');
        }
        
        this.baileys = require(baileysPath);
        console.log(`✅ Baileys loaded from: ${baileysPath}`);
        return this.baileys;
    }

    getBaileys() {
        if (!this.baileys) {
            throw new Error('Baileys not loaded. Call load() first.');
        }
        return this.baileys;
    }
}

module.exports = BaileysLoader;
