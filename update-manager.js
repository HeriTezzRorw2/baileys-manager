const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const config = require('./config');

class UpdateManager {
    constructor() {
        this.versionsDir = path.join(__dirname, 'versions');
        this.currentLink = path.join(__dirname, 'versions', 'current');
        this.config = config;
    }

    async installVersion(version) {
        const versionDir = path.join(this.versionsDir, `v${version}`);
        if (!fs.existsSync(versionDir)) {
            fs.mkdirSync(versionDir, { recursive: true });
            console.log(`📦 Installing Baileys v${version}...`);
            execSync(`npm install ${this.config.versions[version]} --prefix ${versionDir}`, { stdio: 'inherit' });
            console.log(`✅ Baileys v${version} installed!`);
        }
        return versionDir;
    }

    async switchVersion(version) {
        const versionDir = await this.installVersion(version);
        if (fs.existsSync(this.currentLink)) {
            fs.unlinkSync(this.currentLink);
        }
        fs.symlinkSync(versionDir, this.currentLink, 'dir');
        console.log(`🔄 Switched to Baileys v${version}`);
    }

    async updateFork() {
        const forkDir = path.join(__dirname, 'forks', 'custom-baileys');
        if (fs.existsSync(forkDir)) {
            execSync(`cd ${forkDir} && git pull`, { stdio: 'inherit' });
        } else {
            execSync(`git clone ${this.config.forkRepo} ${forkDir}`, { stdio: 'inherit' });
        }
        console.log(`✅ Fork updated!`);
    }

    async autoUpdate() {
        console.log('🔄 Auto-updating Baileys...');
        try {
            await this.updateFork();
            await this.switchVersion('fork');
        } catch (err) {
            console.error('Auto-update failed:', err.message);
        }
    }
}

module.exports = UpdateManager;
