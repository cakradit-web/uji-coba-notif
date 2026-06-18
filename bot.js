const axios = require('axios');

// Masukkan Token Bot Anda di sini
const TELEGRAM_BOT_TOKEN = '8959505947:AAGE8XZIMudvI8aZTnn6L7iN7CYzaWw46kU'; 
const BASE_URL = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

let lastUpdateId = 0; // Berfungsi sebagai penanda agar bot tidak membaca pesan lama berulang kali

// ----------------------------------------------------
// FUNGSI 1: Untuk Membalas Pesan (Seperti program awal)
// ----------------------------------------------------
async function balasPesan(chatId, teksBalasan) {
  try {
    await axios.post(`${BASE_URL}/sendMessage`, {
      chat_id: chatId,
      text: teksBalasan
    });
  } catch (error) {
    console.error('Gagal membalas pesan');
  }
}

// ----------------------------------------------------
// FUNGSI 2: Mengecek Pesan Masuk secara Terus-menerus
// ----------------------------------------------------
async function cekPesanBaru() {
  try {
    // Membaca kotak masuk bot (seperti yang Anda lakukan di browser Chrome)
    const response = await axios.get(`${BASE_URL}/getUpdates`, {
      params: {
        offset: lastUpdateId + 1, // Melewati pesan yang sudah dibaca
        timeout: 10               // Tunggu 10 detik jika tidak ada pesan
      }
    });

    const pesanMasuk = response.data.result;

    // Jika ada pesan baru, proses satu per satu
    for (let i = 0; i < pesanMasuk.length; i++) {
      const update = pesanMasuk[i];
      lastUpdateId = update.update_id; // Simpan ID pesan ini agar tidak dibaca lagi nanti

      // Pastikan yang masuk adalah pesan teks
      if (update.message && update.message.text) {
        const idPengirim = update.message.chat.id;
        const teksDariPengirim = update.message.text;
        const namaPengirim = update.message.from.first_name;

        // Tampilkan pesan di terminal VS Code
        console.log(`Pesan dari ${namaPengirim}: ${teksDariPengirim}`);

        // ==========================================
        // LOGIKA CHAT-CHATAN (Ubah sesuai keinginan)
        // ==========================================
        if (teksDariPengirim === '/start') {
          balasPesan(idPengirim, `Halo ${namaPengirim}! Bot Node.js di MacBook sudah aktif merespons pesan Anda.`);
        } 
        else if (teksDariPengirim.toLowerCase() === 'ping') {
          balasPesan(idPengirim, 'Pong! Koneksi lancar jaya. 🚀');
        } 
        else if (teksDariPengirim.toLowerCase() === 'halo') {
          balasPesan(idPengirim, 'Halo juga! Ada yang bisa saya bantu?');
        }
        else {
          balasPesan(idPengirim, `Anda tadi mengetik: "${teksDariPengirim}". Bot belum mengerti perintah tersebut.`);
        }
      }
    }
  } catch (error) {
    console.error('Terjadi kesalahan saat mengecek server Telegram.');
  }

  // Ulangi fungsi ini terus-menerus untuk memantau pesan (Looping)
  setTimeout(cekPesanBaru, 1000);
}

// Menjalankan program
console.log('Bot sedang berjalan. Silakan kirim pesan ke bot Anda dari HP...');
cekPesanBaru();