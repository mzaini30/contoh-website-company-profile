(() => {
  const PILLARS = {
    '01': {
      code: 'PILAR 01',
      title: 'Strategi Korporat',
      desc: 'Penyelarasan portofolio unit usaha, skenario alokasi belanja modal, serta uji kelayakan akuisisi dan divestasi untuk keputusan dewan direksi.',
      mandate: 'Saat perusahaan menghadapi ekspansi lintas lini, konsolidasi grup usaha, atau evaluasi ulang prioritas investasi tahunan.',
      rows: {
        ringkas: [
          ['Audit Portofolio Unit', 'Pemetaan kontribusi margin dan pengelompokan unit inti vs non-inti.', 'Tahap Awal'],
          ['Skenario Alokasi Modal', 'Matriks prioritas investasi tiga tahun dengan batas toleransi risiko.', 'Tahap Tengah'],
          ['Memorandum Direksi', 'Dokumen keputusan siap-bahas untuk persetujuan dewan komisaris.', 'Penutup']
        ],
        detail: [
          ['Pemetaan Kontribusi Lini Usaha', 'Evaluasi unit berbasis arus kas bebas, kebutuhan modal kerja, dan ketergantungan rantai internal.', '[Minggu 1-2]'],
          ['Uji Kelayakan M&A / Aliansi', 'Daftar periksa sinergi operasional, risiko integrasi pasca-transaksi, dan batas valuasi wajar.', '[Minggu 3-5]'],
          ['Kerangka Alokasi Belanja Modal', 'Aturan gerbang persetujuan investasi (stage-gate) beserta ambang henti proyek.', '[Minggu 6-7]'],
          ['Paket Keputusan Dewan Direksi', 'Presentasi eksekutif dan lampiran asumsi sensitivitas finansial yang dapat diaudit.', '[Minggu 8]']
        ]
      }
    },
    '02': {
      code: 'PILAR 02',
      title: 'Operasi',
      desc: 'Pembenahan aliran rantai pasok, penghapusan titik hambatan produksi maupun distribusi, dan pengendalian struktur biaya per unit.',
      mandate: 'Saat pertumbuhan pendapatan tidak diikuti perbaikan margin operasi atau waktu serah pesanan mulai melebar.',
      rows: {
        ringkas: [
          ['Pemetaan Hambatan Alur', 'Identifikasi titik tunggu di pengadaan, gudang, dan pengiriman.', 'Tahap Awal'],
          ['Struktur Biaya Unit', 'Pemisahan komponen biaya tetap, biaya variabel, dan pemborosan proses.', 'Tahap Tengah'],
          ['Protokol Operasi Baru', 'Standar koordinasi lintas unit beserta indikator pantau mingguan.', 'Penutup']
        ],
        detail: [
          ['Audit Siklus Pengadaan hingga Kirim', 'Pengukuran waktu tunggu per simpul rantai pasok dan pemetaan penyebab keterlambatan.', '[Minggu 1-2]'],
          ['Desain Ulang Alokasi Kapasitas', 'Penyeimbangan jadwal kerja, stok pengaman, dan rute distribusi antar wilayah.', '[Minggu 3-5]'],
          ['Papan Kendali Biaya Unit', 'Template pelacakan harian varians bahan baku, lembur, dan tingkat cacat.', '[Minggu 6-7]'],
          ['Uji Coba Unit Percontohan', 'Pendampingan implementasi pada satu fasilitas utama sebelum replikasi nasional.', '[Minggu 8-10]']
        ]
      }
    },
    '03': {
      code: 'PILAR 03',
      title: 'Riset Pasar',
      desc: 'Validasi langsung segmen pelanggan B2B, pemetaan posisi kompetitor, dan penyusunan rencana masuk pasar berbasis perilaku pembelian nyata.',
      mandate: 'Sebelum meluncurkan lini produk baru, memasuki wilayah geografis baru, atau mengubah struktur harga kontrak.',
      rows: {
        ringkas: [
          ['Wawancara Pembeli B2B', 'Penggalian kriteria seleksi vendor dan hambatan perpindahan kontrak.', 'Tahap Awal'],
          ['Peta Posisi Kompetitor', 'Perbandingan fitur layanan, skema harga, dan celah pemenuhan pasar.', 'Tahap Tengah'],
          ['Rencana Masuk Pasar', 'Penentuan segmen prioritas, saluran akuisisi, dan pesan penawaran.', 'Penutup']
        ],
        detail: [
          ['Pemetaan Komite Pembeli B2B', 'Identifikasi peran pengguna teknis, pengadaan, dan penyetuju anggaran di klien sasaran.', '[Minggu 1-2]'],
          ['Analisis Struktur Penawaran Kompetitor', 'Perbandingan perjanjian tingkat layanan (SLA), syarat pembayaran, dan cakupan purna jual.', '[Minggu 3-4]'],
          ['Uji Elastisitas Paket Harga', 'Validasi struktur kontrak tahunan vs berbasis proyek pada responden pasar.', '[Minggu 5-6]'],
          ['Buku Panduan Penjualan B2B', 'Kriteria kualifikasi prospek dan urutan materi pitching untuk tim komersial.', '[Minggu 7-8]']
        ]
      }
    },
    '04': {
      code: 'PILAR 04',
      title: 'Tata Kelola',
      desc: 'Penyusunan kerangka manajemen risiko operasional, pembagian wewenang keputusan, dan sistem audit kinerja berkala.',
      mandate: 'Saat skala organisasi bertambah kompleks dan direksi memerlukan kendali pengawasan yang seragam antar divisi.',
      rows: {
        ringkas: [
          ['Matriks Risiko Kunci', 'Daftar risiko finansial, operasional, dan kepatuhan beserta pemilik mitigasi.', 'Tahap Awal'],
          ['Bagan Wewenang Keputusan', 'Kejelasan batas persetujuan antara direksi, kepala divisi, dan cabang.', 'Tahap Tengah'],
          ['Ritme Audit Kinerja', 'Kalender tinjauan bulanan dan kuartalan dengan format laporan standar.', 'Penutup']
        ],
        detail: [
          ['Inventarisasi Risiko Lintas Fungsi', 'Pemetaan probabilitas, dampak finansial, dan sinyal peringatan dini per divisi.', '[Minggu 1-2]'],
          ['Penyusunan Matriks RACI & Batas Otoritas', 'Penetapan siapa menyetujui, meninjau, dan mengeksekusi keputusan anggaran.', '[Minggu 3-4]'],
          ['Protokol Eskalasi Insiden', 'Alur pelaporan gangguan operasional maupun kepatuhan dengan batas waktu respons.', '[Minggu 5]'],
          ['Format Tinjauan Kinerja Kuartalan', 'Standar dokumen evaluasi direksi agar antar unit dapat dibandingkan setara.', '[Minggu 6]']
        ]
      }
    }
  };

  let activePillar = '01';
  let activeDepth = 'ringkas';
  const selectedScope = new Set(['01']);

  const heroTiles = document.querySelectorAll('.matrix-tile');
  const benchTabs = document.querySelectorAll('.bench-tab');
  const depthButtons = document.querySelectorAll('.cell-toggle');
  const benchPanel = document.getElementById('bench-panel');
  const benchTitle = document.getElementById('bench-title');
  const benchDesc = document.getElementById('bench-desc');
  const benchMandate = document.getElementById('bench-mandate');
  const benchTableBody = document.getElementById('bench-table-body');
  const toggleScopeBtn = document.getElementById('toggle-scope-btn');
  const selectedScopeBox = document.getElementById('selected-scope-box');

  function animateBenchPanel() {
    if (!benchPanel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    benchPanel.classList.remove('is-switching');
    void benchPanel.offsetWidth;
    benchPanel.classList.add('is-switching');
  }

  function renderBench({ animate = false } = {}) {
    const data = PILLARS[activePillar];
    if (!data) return;

    if (animate) animateBenchPanel();

    heroTiles.forEach((btn) => {
      const match = btn.dataset.pillar === activePillar;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });

    benchTabs.forEach((tab) => {
      const match = tab.dataset.pillar === activePillar;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    benchPanel.setAttribute('aria-labelledby', `tab-${activePillar}`);
    benchTitle.textContent = data.title;
    benchDesc.textContent = data.desc;
    benchMandate.textContent = data.mandate;

    const isInScope = selectedScope.has(activePillar);
    toggleScopeBtn.classList.toggle('is-selected', isInScope);
    toggleScopeBtn.setAttribute('aria-pressed', isInScope ? 'true' : 'false');
    toggleScopeBtn.textContent = isInScope ? 'Terpilih untuk Proposal' : 'Tambahkan ke Proposal';

    const rows = data.rows[activeDepth];
    benchTableBody.innerHTML = '';
    rows.forEach(([col1, col2, col3]) => {
      const tr = document.createElement('tr');
      const td1 = document.createElement('td');
      const td2 = document.createElement('td');
      const td3 = document.createElement('td');
      td1.textContent = col1;
      td2.textContent = col2;
      td3.textContent = col3;
      tr.append(td1, td2, td3);
      benchTableBody.appendChild(tr);
    });
  }

  function renderSelectedScope() {
    selectedScopeBox.innerHTML = '';
    const heading = document.createElement('h3');
    heading.className = 'sub-rule-heading';
    heading.textContent = 'Pilar Layanan Terpilih';
    selectedScopeBox.appendChild(heading);

    if (selectedScope.size === 0) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'scope-empty-state';
      const p = document.createElement('p');
      p.textContent = 'Belum ada pilar yang dipilih. Pilih pilar dari matriks layanan di atas atau tambahkan pilar utama di bawah ini.';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-outline-lacquer btn-sm';
      btn.textContent = 'Pilih Pilar Strategi Korporat';
      btn.addEventListener('click', () => {
        selectedScope.add('01');
        activePillar = '01';
        renderBench();
        renderSelectedScope();
      });
      emptyDiv.append(p, btn);
      selectedScopeBox.appendChild(emptyDiv);
      return;
    }

    const list = document.createElement('ul');
    list.className = 'scope-pill-list';
    Array.from(selectedScope).sort().forEach((code) => {
      const pillar = PILLARS[code];
      const li = document.createElement('li');
      li.className = 'scope-pill-item';
      const label = document.createElement('span');
      label.textContent = `${code} ${pillar.title}`;
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'scope-remove-btn';
      removeBtn.setAttribute('aria-label', `Hapus ${pillar.title} dari ringkasan`);
      removeBtn.textContent = 'Hapus';
      removeBtn.addEventListener('click', () => {
        selectedScope.delete(code);
        renderBench();
        renderSelectedScope();
      });
      li.append(label, removeBtn);
      list.appendChild(li);
    });
    selectedScopeBox.appendChild(list);
  }

  heroTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      activePillar = tile.dataset.pillar;
      renderBench({ animate: true });
      document.getElementById('layanan').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  benchTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activePillar = tab.dataset.pillar;
      renderBench({ animate: true });
    });
  });

  depthButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDepth = btn.dataset.depth;
      depthButtons.forEach((b) => {
        const active = b.dataset.depth === activeDepth;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderBench({ animate: true });
    });
  });

  toggleScopeBtn.addEventListener('click', () => {
    if (selectedScope.has(activePillar)) {
      selectedScope.delete(activePillar);
    } else {
      selectedScope.add(activePillar);
    }
    renderBench();
    renderSelectedScope();
  });

  // Mobile Menu Drawer (keyboard & Escape accessible)
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const primaryNav = document.getElementById('primary-nav');

  function setMenuOpen(open) {
    mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    primaryNav.classList.toggle('is-open', open);
  }

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
      setMenuOpen(false);
      mobileMenuBtn.focus();
    }
  });

  // Print Pitch Dossier
  const printBtn = document.getElementById('print-dossier-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  // Pitch Prep Checklist Toggle
  const prepToggle = document.getElementById('prep-toggle');
  const prepPanel = document.getElementById('prep-panel');
  if (prepToggle && prepPanel) {
    prepToggle.addEventListener('click', () => {
      const expanded = prepToggle.getAttribute('aria-expanded') === 'true';
      prepToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      prepPanel.hidden = expanded;
    });
  }

  // FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const icon = trigger.querySelector('.faq-indicator');
      trigger.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
      panel.hidden = isExpanded;
      if (icon) icon.textContent = isExpanded ? '+' : '−';
    });
  });

  // Proposal Form with Validation, Loading, Error Recovery, and Success Summary States
  const form = document.getElementById('proposal-form');
  const nameInput = document.getElementById('client-name');
  const emailInput = document.getElementById('client-email');
  const companyInput = document.getElementById('client-company');
  const timelineInput = document.getElementById('client-timeline');
  const mandateInput = document.getElementById('client-mandate');

  const errName = document.getElementById('err-name');
  const errEmail = document.getElementById('err-email');
  const errCompany = document.getElementById('err-company');
  const errMandate = document.getElementById('err-mandate');

  const submitBtn = document.getElementById('submit-proposal-btn');
  const loadingBanner = document.getElementById('form-loading');
  const errorBanner = document.getElementById('form-error');
  const successBanner = document.getElementById('form-success');
  const retryBtn = document.getElementById('retry-submit-btn');
  const briefPreview = document.getElementById('brief-preview-text');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  function clearErrors() {
    [
      [nameInput, errName],
      [emailInput, errEmail],
      [companyInput, errCompany],
      [mandateInput, errMandate]
    ].forEach(([input, errEl]) => {
      input.removeAttribute('aria-invalid');
      errEl.textContent = '';
    });
  }

  function validateForm() {
    clearErrors();
    let firstInvalid = null;

    if (!nameInput.value.trim()) {
      errName.textContent = 'Isi nama pengambil keputusan.';
      nameInput.setAttribute('aria-invalid', 'true');
      firstInvalid = firstInvalid || nameInput;
    }

    const emailVal = emailInput.value.trim();
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      errEmail.textContent = 'Masukkan alamat email bisnis yang valid.';
      emailInput.setAttribute('aria-invalid', 'true');
      firstInvalid = firstInvalid || emailInput;
    }

    if (!companyInput.value.trim()) {
      errCompany.textContent = 'Isi nama perusahaan atau institusi.';
      companyInput.setAttribute('aria-invalid', 'true');
      firstInvalid = firstInvalid || companyInput;
    }

    if (mandateInput.value.trim().length < 12) {
      errMandate.textContent = 'Jelaskan mandat bisnis minimal 12 karakter.';
      mandateInput.setAttribute('aria-invalid', 'true');
      firstInvalid = firstInvalid || mandateInput;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function buildBriefText() {
    const scopeNames = selectedScope.size > 0
      ? Array.from(selectedScope).sort().map((c) => `${c} ${PILLARS[c].title}`).join(', ')
      : 'Belum ditentukan (konsultasi awal)';
    return [
      'RINGKASAN BRIEF PITCHING',
      `Pengambil Keputusan: ${nameInput.value.trim()}`,
      `Email Bisnis: ${emailInput.value.trim()}`,
      `Perusahaan / Institusi: ${companyInput.value.trim()}`,
      `Target Rapat Direksi: ${timelineInput.value}`,
      `Pilar Layanan Terpilih: ${scopeNames}`,
      `Mandat Bisnis: ${mandateInput.value.trim()}`
    ].join('\n');
  }

  function setFormView(mode) {
    loadingBanner.hidden = mode !== 'loading';
    errorBanner.hidden = mode !== 'error';
    successBanner.hidden = mode !== 'success';
    submitBtn.disabled = mode === 'loading';
  }

  function processSubmission({ forceError = false } = {}) {
    if (!validateForm()) return;
    setFormView('loading');
    copyFeedback.textContent = '';

    window.setTimeout(() => {
      try {
        if (forceError || window.__forceProposalError === true) {
          throw new Error('Submission interrupted');
        }
        briefPreview.textContent = buildBriefText();
        form.hidden = true;
        setFormView('success');
      } catch {
        setFormView('error');
      }
    }, 350);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    processSubmission({ forceError: false });
  });

  retryBtn.addEventListener('click', () => {
    window.__forceProposalError = false;
    if (!validateForm()) {
      setFormView('idle');
      return;
    }
    processSubmission({ forceError: false });
  });

  copyBriefBtn.addEventListener('click', async () => {
    const text = briefPreview.textContent || '';
    try {
      await navigator.clipboard.writeText(text);
      copyFeedback.textContent = 'Ringkasan brief disalin ke clipboard.';
    } catch {
      copyFeedback.textContent = 'Clipboard diblokir browser; silakan salin teks dari kotak di atas secara manual.';
    }
  });

  resetFormBtn.addEventListener('click', () => {
    form.reset();
    clearErrors();
    form.hidden = false;
    setFormView('idle');
    nameInput.focus();
  });

  // Initial render
  renderBench();
  renderSelectedScope();
})();
