const $ = (id) => document.getElementById(id);

function buildPrompt() {
  const idea = $("idea").value.trim();
  if (!idea) {
    $("notice").textContent = "Masukkan ide video terlebih dahulu.";
    $("idea").focus();
    return;
  }
  const style = $("style").value;
  const ratio = $("ratio").value;
  const duration = $("duration").value;
  const language = $("language").value;

  const prompt = [
    "BUAT VIDEO BERDASARKAN BRIEF BERIKUT",
    "",
    "IDE UTAMA:",
    idea,
    "",
    "SPESIFIKASI:",
    `- Gaya visual: ${style}`,
    `- Rasio: ${ratio}`,
    `- Durasi target: ${duration}`,
    `- Bahasa narasi: ${language}`,
    "",
    "ARAHAN PRODUKSI:",
    "1. Buat storyboard berurutan dengan pembuka yang menarik, isi yang jelas, dan penutup yang kuat.",
    "2. Bagi video menjadi beberapa adegan dengan durasi yang masuk akal.",
    "3. Jaga kesinambungan tokoh, pakaian, objek, lokasi, pencahayaan, dan gaya visual antaradegan.",
    "4. Tulis prompt visual terpisah untuk setiap adegan.",
    "5. Jika memakai narasi, buat kalimat yang alami dan sesuai durasi.",
    "6. Sarankan musik latar dan efek suara yang sesuai.",
    "7. Hindari teks acak, watermark, logo yang tidak diminta, dan perubahan karakter yang tidak disengaja.",
    "",
    "OUTPUT YANG DIMINTA:",
    "- Judul video",
    "- Ringkasan cerita",
    "- Storyboard per adegan",
    "- Prompt visual per adegan",
    "- Naskah narasi",
    "- Arahan musik dan efek suara"
  ].join("\\n");

  $("promptOutput").textContent = prompt;
  $("notice").textContent = "Prompt berhasil disusun. Salin untuk diuji di layanan AI pilihan.";
}

$("buildPrompt").addEventListener("click", buildPrompt);
$("copyPrompt").addEventListener("click", async () => {
  const value = $("promptOutput").textContent;
  if (!value || value.startsWith("Prompt akan muncul")) {
    $("notice").textContent = "Buat prompt terlebih dahulu.";
    return;
  }
  try {
    await navigator.clipboard.writeText(value);
    $("notice").textContent = "Prompt berhasil disalin.";
  } catch {
    $("notice").textContent = "Browser tidak mengizinkan salin otomatis. Tekan lama teks prompt lalu pilih Salin.";
  }
});
$("clearForm").addEventListener("click", () => {
  $("idea").value = "";
  $("style").selectedIndex = 0;
  $("ratio").value = "9:16";
  $("duration").value = "30 detik";
  $("language").selectedIndex = 0;
  $("promptOutput").textContent = "Prompt akan muncul di sini setelah kamu menekan “Buat prompt produksi”.";
  $("notice").textContent = "Formulir dibersihkan.";
});
