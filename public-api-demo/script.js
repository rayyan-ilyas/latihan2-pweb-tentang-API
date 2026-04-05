const suratList = document.getElementById('suratList');
const dashboard = document.getElementById('dashboard');
const surahDetail = document.getElementById('surahDetail');
const surahContent = document.getElementById('surahContent');
const backButton = document.getElementById('backButton');
const navItems = document.querySelectorAll('.nav-item');

let allSurahs = [];

// Load daftar surah saat halaman dibuka
window.addEventListener('DOMContentLoaded', loadSurahs);

async function loadSurahs() {
  try {
    const response = await fetch('https://equran.id/api/surat');
    if (!response.ok) throw new Error('Gagal memuat data dari API');
    allSurahs = await response.json();
    renderSuratList();
  } catch (error) {
    suratList.innerHTML = `<div class="error">Error: ${error.message}</div>`;
  }
}

function renderSuratList() {
  suratList.innerHTML = allSurahs.map(surah => `
    <div class="surat-item" data-nomor="${surah.nomor}">
      <span class="surat-item-num">${surah.nomor}</span>
      <div class="surat-item-name">
        <div style="font-weight: 600;">${surah.nama}</div>
        <div style="font-size: 0.8rem; opacity: 0.7;">${surah.arti}</div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.surat-item').forEach(item => {
    item.addEventListener('click', () => {
      const nomor = item.dataset.nomor;
      loadSurahDetail(nomor);
      updateActiveItem(item);
    });
  });
}

async function loadSurahDetail(nomor) {
  surahContent.innerHTML = '<div class="loading">Memuat surah...</div>';
  dashboard.style.display = 'none';
  surahDetail.style.display = 'block';

  try {
    const response = await fetch(`https://equran.id/api/surat/${nomor}`);
    if (!response.ok) throw new Error('Gagal memuat detail surah');
    const surah = await response.json();
    renderSurahDetail(surah);
  } catch (error) {
    surahContent.innerHTML = `<div class="error">Error: ${error.message}</div>`;
  }
}

function renderSurahDetail(surah) {
  surahContent.innerHTML = `
    <div class="surah-header">
      <div class="surah-title">${surah.nama}</div>
      <div class="surah-info">
        <div><strong>Jumlah Ayat:</strong> ${surah.jumlah_ayat}</div>
        <div><strong>Arti:</strong> ${surah.arti}</div>
        <div><strong>Tempat Turun:</strong> ${surah.tempat_turun}</div>
      </div>
      ${surah.deskripsi ? `<div class="surah-description"><strong>Deskripsi:</strong> ${surah.deskripsi}</div>` : ''}
    </div>
    <div class="ayat-list">
      ${surah.ayat.map(ayat => `
        <div class="ayat-card">
          <div class="ayat-header">
            <div class="ayat-number">${ayat.nomor}</div>
          </div>
          <div class="ayat-arabic">${ayat.ar}</div>
          <div class="ayat-translation">${ayat.idn}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function updateActiveItem(item) {
  document.querySelectorAll('.surat-item').forEach(i => i.classList.remove('active'));
  item.classList.add('active');
}

backButton.addEventListener('click', () => {
  dashboard.style.display = 'block';
  surahDetail.style.display = 'none';
  document.querySelectorAll('.surat-item').forEach(i => i.classList.remove('active'));
});

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    if (item.dataset.nav === 'dashboard') {
      dashboard.style.display = 'block';
      surahDetail.style.display = 'none';
    }
  });
});