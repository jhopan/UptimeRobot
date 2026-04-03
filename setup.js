const { execSync, spawnSync } = require('child_process');
const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

function askHidden(question) {
  return new Promise(resolve => {
    process.stdout.write(question);
    const term = process.stdin.isTTY;
    if (term) process.stdin.setRawMode(true);
    
    let pass = '';
    process.stdin.resume();
    process.stdin.setEncoding('utf8');
    
    const handler = (ch) => {
      ch = ch + '';
      if (ch === '\n' || ch === '\r' || ch === '\u0003') {
        if (term) process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdin.removeListener('data', handler);
        process.stdout.write('\n');
        resolve(pass);
      } else if (ch === '\u007f') {
        if (pass.length > 0) {
          pass = pass.slice(0, -1);
          process.stdout.clearLine(0);
          process.stdout.cursorTo(0);
          process.stdout.write(question + '*'.repeat(pass.length));
        }
      } else {
        pass += ch;
        process.stdout.write('*');
      }
    };
    process.stdin.on('data', handler);
  });
}

async function pushConfigToKV(config) {
  const configJson = JSON.stringify(config);
  const escape = configJson.replace(/"/g, '\\"');
  try {
    execSync(`npx wrangler kv key put --binding=KV_NAME "config" "${escape}"`, { stdio: 'inherit' });
    console.log("✅ Konfigurasi berhasil disimpan ke KV!");
  } catch(e) {
    console.log("❌ Gagal menulis config ke KV. Anda bisa set manual dari Settings di dashboard.");
  }
}

async function menu() {
  console.clear();
  console.log("║══════════════════════════════════════════════════════╗");
  console.log("║    🚀  UPTIME ROBOT PREMIUM - SETUP MENU  🚀         ║");
  console.log("║    Credit: jhopanstore                               ║");
  console.log("╚══════════════════════════════════════════════════════╝");
  console.log("");
  console.log("  [1]  Login ke Cloudflare (Wrangler)");
  console.log("  [2]  Buat KV Database & Ambil ID");
  console.log("  [3]  Setup Worker, Config & Deploy");
  console.log("  [4]  Logout dari Cloudflare (Aman di perangkat umum)");
  console.log("  [5]  Exit");
  console.log("");
  console.log("────────────────────────────────────────────────────────");

  const choice = await ask("  Pilih menu (1-5): ");
  console.log("");

  try {
    if (choice === '1') {
      console.log("🌐 Membuka browser untuk login ke Cloudflare...\n");
      execSync('npx wrangler login', { stdio: 'inherit' });
      console.log("\n✅ Login berhasil!");
    }

    else if (choice === '2') {
      console.log("📦 Membuat KV Namespace bernama 'UPTIME_DB'...\n");
      try {
        const output = execSync('npx wrangler kv namespace create UPTIME_DB', { encoding: 'utf-8' });
        console.log("--- OUTPUT CLOUDFLARE ---");
        console.log(output);
        console.log("-------------------------");
        console.log("✅ PENTING: Copy ID panjang dari 'id = \"...\"' di atas. Anda butuhkan di Menu [3].");
      } catch(e) {
        if (e.stdout) console.log(e.stdout.toString());
        console.log("❌ Gagal membuat KV. Pastikan sudah login dengan Menu [1].");
      }
    }

    else if (choice === '3') {
      console.log("⚙️  Setup Worker, Config & Deploy\n");

      const kvId = await ask("  [1/6] Paste KV ID dari Menu [2]: ");
      if (!kvId.trim()) { console.log("❌ KV ID wajib diisi!"); }
      else {
        // Generate wrangler.toml
        const toml = `name = "uptime-robot-premium"\nmain = "worker.js"\ncompatibility_date = "2023-10-25"\n\n[triggers]\ncrons = ["*/1 * * * *"]\n\n[[kv_namespaces]]\nbinding = "KV_NAME"\nid = "${kvId.trim()}"\n`;
        fs.writeFileSync('wrangler.toml', toml);
        console.log("✅ wrangler.toml berhasil dibuat.\n");

        // Ask for credentials
        const username = await ask("  [2/6] Username admin (default: jhopanstore): ");
        const password = await askHidden("  [3/6] Password admin (default: sukadukabersamau): ");
        const tgToken  = await ask("  [4/6] Telegram Bot Token (kosongkan untuk skip): ");
        const tgChatId = await ask("  [5/6] Telegram Chat ID (kosongkan untuk skip): ");

        const config = {
          username: username.trim() || "jhopanstore",
          password: password.trim() || "sukadukabersamau",
          tgToken:  tgToken.trim() || "",
          tgChatId: tgChatId.trim() || ""
        };

        // Deploy
        console.log("\n  [6/6] Mendeploy ke Cloudflare...\n");
        execSync('npx wrangler deploy', { stdio: 'inherit' });
        console.log("\n✅ Deploy berhasil!\n");

        // Push config to KV
        console.log("📤 Menyimpan konfigurasi langsung ke KV...\n");
        await pushConfigToKV(config);

        console.log("\n🎉 SELESAI! Worker Anda sudah aktif dan dikonfigurasi sepenuhnya.");
        console.log("   Cek URL Worker di output deploy di atas.\n");
      }
    }

    else if (choice === '4') {
      console.log("🔒 Melogout dari Cloudflare...\n");
      execSync('npx wrangler logout', { stdio: 'inherit' });
      console.log("\n✅ Logout berhasil. Aman ditinggalkan.");
    }

    else if (choice === '5') {
      console.log("╔══════════════════════════════════════════════════════╗");
      console.log("║                                                      ║");
      console.log("║   Terima kasih sudah menggunakan tool ini!           ║");
      console.log("║                                                      ║");
      console.log("║   ⭐  Credit: jhopanstore                             ║");
      console.log("║   🌐  github.com/jhopan/UptimeRobot                  ║");
      console.log("║                                                      ║");
      console.log("╚══════════════════════════════════════════════════════╝\n");
      rl.close();
      return;
    } else {
      console.log("❌ Pilihan tidak valid! Masukkan angka 1-5.");
    }
  } catch(err) {
    console.error("\n❌ Terjadi kesalahan:\n", err.message);
  }

  await ask("\n  Tekan Enter untuk kembali ke menu...");
  menu();
}

menu();
