// Mobile (390) frames for Mighty, dark + Zamrud. Writes m1..m4 jsx.
import { writeFileSync } from 'node:fs';
const C = {
  page: '#141517', ink: '#EEEEEB', muted: '#A3A4A3', line: '#2E2F32', panel: '#1C1D1F', pill: '#232427',
  acc: '#0A7F57', accLight: '#19C48A', accDeep: '#0A3D2C', accBase: '#0C2119',
  win: '#FBFBF9', winAlt: '#F1F2EE', wInk: '#1C1D1F', wMuted: '#5C5E62', wLine: '#DCDDD8',
  bar: '#9AA1A8', p20: '#1F4FA8', small: '#7D858C',
};
const D = 'font="Red Hat Display"', T = 'font="Red Hat Text"';
const w = (f, s) => writeFileSync(new URL(f, import.meta.url), s);
const barbell = (h, wd) => `<Frame name="Barbel" w="fill" h={${h}} flex="row" items="center">
      <Frame w={${wd}} h={8} rounded={2} bg="${C.bar}" /><Frame w={6} h={${Math.round(h * 0.4)}} rounded={2} bg="${C.small}" /><Frame w={14} h={${h}} rounded={3} bg="${C.p20}" /><Frame w={7} h={18} rounded={2} bg="${C.wInk}" />
      <Frame w="fill" h={5} bg="${C.bar}" />
      <Frame w={7} h={18} rounded={2} bg="${C.wInk}" /><Frame w={14} h={${h}} rounded={3} bg="${C.p20}" /><Frame w={6} h={${Math.round(h * 0.4)}} rounded={2} bg="${C.small}" /><Frame w={${wd}} h={8} rounded={2} bg="${C.bar}" />
    </Frame>`;
const nav = `<Frame name="Nav" w="fill" h={64} flex="row" items="center" justify="between" px={24}>
    <Text name="Logo" ${D} weight="semibold" size={22} color="${C.ink}">Mighty</Text>
    <Frame name="Tombol menu" w={44} h={44} flex="row" items="center" justify="center" rounded={22} stroke="${C.line}" strokeWidth={1}><Icon name="lucide:menu" size={20} color="${C.ink}" /></Frame>
  </Frame>`;

// ---------- M1 Hero ----------
w('m1-hero.jsx', `<Frame name="Mighty Mobile / 1 Hero" w={390} h={844} flex="col" items="center" bg="${C.page}" overflow="hidden">
  <Ellipse name="Cahaya atas" w={520} h={360} position="absolute" x={-65} y={-220} bg="#19C48A" opacity={0.3} />
  ${nav}
  <Frame name="Teks hero" w="fill" flex="col" items="center" px={24} pt={32} gap={14}>
    <Frame name="Pil" h={30} px={12} flex="row" items="center" gap={8} rounded={999} bg="${C.pill}">
      <Frame w={7} h={7} rounded={4} bg="${C.accLight}" />
      <Text ${T} size={13} weight="medium" color="${C.ink}">Tanpa daftar akun, data contoh terisi</Text>
    </Frame>
    <Text name="H1" w="fill" align="center" ${D} weight="medium" size={42} lineHeight={44} letterSpacing={-1.5} color="${C.ink}">Catat set gym, tahu beban sesi depan</Text>
    <Text name="Lead" w="fill" align="center" ${T} size={17} lineHeight={26} color="${C.muted}">Isi beban dan repetisi hari ini, lalu lihat beban sesi depan beserta piring yang perlu dipasang.</Text>
    <Frame name="Tombol" w="fill" flex="col" gap={10} pt={6}>
      <Frame w="fill" h={48} flex="row" items="center" justify="center" rounded={999} bg="${C.acc}"><Text ${T} size={16} weight="medium" color="#FFFFFF">Hitung beban saya</Text></Frame>
      <Frame w="fill" h={48} flex="row" items="center" justify="center" rounded={999} stroke="#5C5E62" strokeWidth={1}><Text ${T} size={16} weight="medium" color="${C.ink}">Lihat cara hitung</Text></Frame>
    </Frame>
  </Frame>
  <Frame h={24} w={10} />
  <Frame name="Bingkai menyala" w={342} h="fill" roundedTL={20} roundedTR={20} overflow="hidden">
    <Frame name="Latar" w={342} h={400} position="absolute" x={0} y={0} overflow="hidden" bg="linear-gradient(180deg, ${C.accBase} 0%, ${C.page} 100%)" noise="mono">
      <Ellipse name="Cahaya 1" w={300} h={220} position="absolute" x={-90} y={30} bg="${C.acc}" opacity={0.75} />
      <Ellipse name="Cahaya 2" w={280} h={200} position="absolute" x={170} y={-60} bg="${C.accLight}" opacity={0.5} />
    </Frame>
    <Frame name="Jendela app" w={310} x={16} y={24} position="absolute" flex="col" rounded={14} bg="${C.win}" shadow="0 20 50 #00000066" overflow="hidden">
      <Frame w="fill" h={46} flex="row" items="center" justify="between" px={16}>
        <Text ${D} weight="medium" size={16} color="${C.wInk}">Bench Press</Text>
        <Frame h={24} px={9} flex="row" items="center" rounded={999} bg="#EEEEEB"><Text ${T} size={11} weight="medium" color="${C.wMuted}">Data contoh</Text></Frame>
      </Frame>
      <Frame w="fill" h={1} bg="#E1E1DD" />
      <Frame w="fill" flex="col" gap={4} p={16}>
        <Text ${T} size={12} weight="medium" color="${C.wMuted}">Sesi berikutnya</Text>
        <Frame flex="row" items="end" gap={6}><Text name="Beban berikutnya" ${D} weight="medium" size={60} lineHeight={60} letterSpacing={-2} color="${C.wInk}">62,5</Text><Text ${D} weight="medium" size={22} lineHeight={36} color="${C.wInk}">kg</Text></Frame>
        <Frame flex="row" items="center" gap={6}><Icon name="lucide:trending-up" size={14} color="${C.acc}" /><Text ${T} size={13} weight="semibold" color="${C.acc}">Naik 2,5 kg dari sesi lalu</Text></Frame>
        <Frame h={8} w={10} />
        ${barbell(56, 18)}
      </Frame>
    </Frame>
    <Frame name="Pudar" w={342} h={60} position="absolute" x={0} y={272} bg="linear-gradient(180deg, ${C.page}00 0%, ${C.page} 100%)" />
  </Frame>
</Frame>`);

// ---------- M2 Coba aplikasi ----------
const chip = (t, a) => a
  ? `<Frame h={40} px={16} flex="row" items="center" rounded={999} bg="${C.acc}"><Text ${T} size={14} weight="medium" color="#FFFFFF">${t}</Text></Frame>`
  : `<Frame h={40} px={16} flex="row" items="center" rounded={999} bg="#FFFFFF" stroke="${C.wLine}" strokeWidth={1}><Text ${T} size={14} weight="medium" color="${C.wInk}">${t}</Text></Frame>`;
const inp = (v, u, wd) => `<Frame w={${wd}} h={48} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="${C.wLine}" strokeWidth={1}><Text ${T} size={17} weight="medium" color="${C.wInk}">${v}</Text><Text ${T} size={13} color="${C.wMuted}">${u}</Text></Frame>`;
const row = (n, last) => `
      <Frame name="Set ${n}" w="fill" flex="col" gap={4} py={10}>
        <Frame w="fill" flex="row" items="center" gap={10}>
          <Text w={18} ${D} weight="medium" size={18} color="${C.wInk}">${n}</Text>
          ${inp('60', 'kg', 104)}
          ${inp('8', 'rep', 84)}
          <Frame name="Hapus set" w={44} h={44} flex="row" items="center" justify="center" rounded={22}><Icon name="lucide:x" size={16} color="${C.wMuted}" /></Frame>
        </Frame>
        <Frame w="fill" flex="row" pl={28}><Text ${T} size={13} color="${C.wMuted}">Sesi lalu ${last}</Text></Frame>
      </Frame>
      <Frame w="fill" h={1} bg="${C.wLine}" />`;
const bar = (v, h, next) => `<Frame flex="col" items="center" gap={5}><Text ${T} size={11} weight="${next ? 'semibold' : 'regular'}" color="${next ? C.acc : C.wMuted}">${v}</Text><Frame w={24} h={${h}} rounded={3} bg="${next ? C.acc : '#D3D3CF'}" /></Frame>`;

w('m2-coba.jsx', `<Frame name="Mighty Mobile / 2 Coba aplikasi" w={390} flex="col" bg="${C.page}" px={24} pt={72} pb={72} gap={24}>
  <Frame w="fill" flex="col" gap={10}>
    <Text name="H2" w="fill" ${D} weight="medium" size={34} lineHeight={38} letterSpacing={-1} color="${C.ink}">Coba dengan data contoh</Text>
    <Text w="fill" ${T} size={16} lineHeight={24} color="${C.muted}">Lima latihan dan enam sesi riwayat sudah terisi. Ubah angkanya, lalu tekan Hitung.</Text>
    <Frame name="Atur ulang" h={44} px={16} flex="row" items="center" gap={8} rounded={999} stroke="${C.line}" strokeWidth={1}><Icon name="lucide:rotate-ccw" size={16} color="${C.ink}" /><Text ${T} size={15} weight="medium" color="${C.ink}">Atur ulang data contoh</Text></Frame>
  </Frame>
  <Frame name="Jendela app" w="fill" flex="col" rounded={18} bg="${C.win}" overflow="hidden">
    <Frame name="Pilihan latihan" w="fill" flex="row" gap={8} pt={16} pl={16} overflow="hidden">
      ${chip('Bench Press', true)}${chip('Squat')}${chip('Deadlift')}${chip('Overhead Press')}
    </Frame>
    <Frame name="Catatan" w="fill" flex="col" gap={14} p={18}>
      <Frame w="fill" flex="col" gap={4}>
        <Text ${D} weight="medium" size={28} lineHeight={32} letterSpacing={-0.6} color="${C.wInk}">Bench Press</Text>
        <Text w="fill" ${T} size={14} lineHeight={21} color="${C.wMuted}">Target 3 set, 6 sampai 8 repetisi. Sesi lalu Senin, 8 Desember.</Text>
      </Frame>
      <Frame name="Tabel set" w="fill" flex="col">
        <Frame w="fill" h={1} bg="${C.wLine}" />${row(1, '60 × 8')}${row(2, '60 × 8')}${row(3, '60 × 7')}
        <Frame name="Tambah set" h={44} flex="row" items="center" gap={8}><Icon name="lucide:plus" size={16} color="${C.acc}" /><Text ${T} size={15} weight="medium" color="${C.acc}">Tambah set</Text></Frame>
      </Frame>
      <Frame name="Tombol hitung" w="fill" h={52} flex="row" items="center" justify="center" rounded={999} bg="${C.acc}"><Text ${T} size={16} weight="medium" color="#FFFFFF">Hitung beban berikutnya</Text></Frame>
    </Frame>
    <Frame name="Hasil" w="fill" flex="col" gap={14} p={18} bg="${C.winAlt}">
      <Frame w="fill" flex="col" gap={2}>
        <Text ${T} size={13} weight="semibold" color="${C.wMuted}">Sesi berikutnya</Text>
        <Frame flex="row" items="end" gap={6}><Text name="Beban berikutnya" ${D} weight="medium" size={80} lineHeight={80} letterSpacing={-2.5} color="${C.wInk}">62,5</Text><Text ${D} weight="medium" size={28} lineHeight={46} color="${C.wInk}">kg</Text></Frame>
        <Frame flex="row" items="center" gap={6}><Icon name="lucide:trending-up" size={15} color="${C.acc}" /><Text ${T} size={14} weight="semibold" color="${C.acc}">Naik 2,5 kg, mulai dari 6 repetisi</Text></Frame>
      </Frame>
      ${barbell(70, 20)}
      <Frame w="fill" flex="row" items="center" gap={12} wrap={true}>
        <Text ${T} size={13} color="${C.wMuted}">Per sisi</Text>
        <Frame flex="row" items="center" gap={6}><Frame w={10} h={10} rounded={2} bg="${C.p20}" /><Text ${T} size={13} weight="medium" color="${C.wInk}">20 kg</Text></Frame>
        <Frame flex="row" items="center" gap={6}><Frame w={10} h={10} rounded={2} bg="${C.small}" /><Text ${T} size={13} weight="medium" color="${C.wInk}">1,25 kg</Text></Frame>
        <Text ${T} size={13} color="${C.wMuted}">Batang 20 kg</Text>
      </Frame>
      <Frame w="fill" h={1} bg="${C.wLine}" />
      <Text w="fill" ${T} size={14} lineHeight={22} color="${C.wInk}">Ketiga set mencapai 8 repetisi, batas atas target. Beban naik sedikit dan repetisi kembali ke 6.</Text>
      <Frame name="Grafik" w="fill" h={110} flex="row" items="end" justify="between">
        ${bar('55', 30)}${bar('57,5', 44)}${bar('57,5', 44)}${bar('57,5', 44)}${bar('60', 60)}${bar('60', 60)}${bar('62,5', 76, true)}
      </Frame>
      <Text ${T} size={12} color="${C.wMuted}">Enam sesi terakhir dan sesi depan</Text>
    </Frame>
  </Frame>
</Frame>`);

// ---------- M3 Cara hitung ----------
const lane = (title, rule, ex, active) => `<Frame name="Jalur ${title}" w="fill" flex="col" gap={6} p={18} rounded={14} bg="${active ? '#10261D' : C.panel}" stroke="${active ? C.accLight : C.line}" strokeWidth={${active ? 1.5 : 1}}>
        <Frame w="fill" flex="row" items="center" justify="between">
          <Text ${D} weight="medium" size={24} color="${active ? C.accLight : C.ink}">${title}</Text>
          ${active ? `<Frame h={24} px={9} flex="row" items="center" rounded={999} bg="${C.accDeep}"><Text ${T} size={11} weight="semibold" color="${C.accLight}">Hasil contoh</Text></Frame>` : ''}
        </Frame>
        <Text w="fill" ${T} size={15} lineHeight={22} color="${C.ink}">${rule}</Text>
        <Text w="fill" ${T} size={13} lineHeight={20} color="${C.muted}">${ex}</Text>
      </Frame>`;
const vline = (h, col) => `<Frame w="fill" h={${h}} flex="row" pl={28}><Frame w={2} h="fill" bg="${col}" /></Frame>`;

w('m3-cara.jsx', `<Frame name="Mighty Mobile / 3 Cara hitung" w={390} flex="col" px={24} pt={72} pb={72} gap={28} bg="linear-gradient(170deg, ${C.accBase} 0%, ${C.page} 45%)">
  <Frame w="fill" flex="col" gap={10}>
    <Text name="H2" w="fill" ${D} weight="medium" size={34} lineHeight={38} letterSpacing={-1} color="${C.ink}">Satu aturan, tiga kemungkinan hasil</Text>
    <Text w="fill" ${T} size={16} lineHeight={24} color="${C.muted}">Mighty membandingkan repetisi hari ini dengan rentang target latihanmu, lalu memilih satu dari tiga jalur.</Text>
  </Frame>
  <Frame name="Diagram" w="fill" flex="col">
    <Frame name="Masukan" w="fill" flex="row" items="center" gap={14} p={18} rounded={14} bg="${C.panel}" stroke="${C.line}" strokeWidth={1}>
      <Frame w={40} h={40} flex="row" items="center" justify="center" rounded={10} bg="#26272A"><Icon name="lucide:notebook-pen" size={20} color="${C.ink}" /></Frame>
      <Frame w="fill" flex="col" gap={2}><Text ${D} weight="medium" size={19} color="${C.ink}">Set hari ini</Text><Text w="fill" ${T} size={14} lineHeight={20} color="${C.muted}">Bench Press 60 kg, 8, 8, 8 repetisi</Text></Frame>
    </Frame>
    ${vline(28, C.accLight)}
    <Frame name="Aturan" w="fill" flex="row" items="center" gap={14} p={18} rounded={14} bg="${C.accDeep}" stroke="${C.acc}" strokeWidth={1}>
      <Frame w={40} h={40} flex="row" items="center" justify="center" rounded={10} bg="${C.acc}"><Icon name="lucide:scale" size={20} color="#FFFFFF" /></Frame>
      <Frame w="fill" flex="col" gap={2}><Text ${D} weight="medium" size={19} color="${C.ink}">Cek rentang 6 sampai 8</Text><Text w="fill" ${T} size={14} lineHeight={20} color="#C9D6CF">Semua set di batas atas? Dua sesi di bawah batas bawah?</Text></Frame>
    </Frame>
    ${vline(28, C.accLight)}
    <Frame name="Jalur" w="fill" flex="col" gap={12}>
      ${lane('Naik', 'Semua set mencapai batas atas: tambah 2,5 kg untuk tubuh atas, 5 kg untuk tubuh bawah.', '60 kg dengan 8, 8, 8 jadi 62,5 kg', true)}
      ${lane('Tetap', 'Belum semua set mencapai batas atas: beban sama, kejar satu repetisi lagi.', '60 kg dengan 8, 8, 7 tetap 60 kg')}
      ${lane('Turun', 'Dua sesi berturut-turut di bawah batas bawah: kurangi 10% supaya pulih.', '60 kg dengan 5, 5, 4 dua kali jadi 54 kg')}
    </Frame>
  </Frame>
</Frame>`);

// ---------- M4 Penutup ----------
w('m4-penutup.jsx', `<Frame name="Mighty Mobile / 4 Penutup" w={390} flex="col" bg="${C.page}" overflow="hidden">
  <Ellipse name="Halo" w={460} h={360} position="absolute" x={-35} y={60} bg="${C.acc}" opacity={0.45} />
  <Frame name="Ajakan" w="fill" h={560} flex="col" items="center" justify="center" gap={16} px={24}>
    <Text name="H2" w="fill" align="center" ${D} weight="medium" size={38} lineHeight={42} letterSpacing={-1.2} color="${C.ink}">Sesi berikutnya dimulai dari catatan hari ini</Text>
    <Text w="fill" align="center" ${T} size={16} lineHeight={24} color="${C.muted}">Tanpa akun dan tanpa unduhan. Data tersimpan di browser yang kamu pakai.</Text>
    <Frame h={4} w={10} />
    <Frame w="fill" h={52} flex="row" items="center" justify="center" rounded={999} bg="${C.acc}"><Text ${T} size={16} weight="medium" color="#FFFFFF">Hitung beban saya</Text></Frame>
  </Frame>
  <Frame name="Footer" w="fill" flex="col" gap={24} px={24} pb={40}>
    <Frame w="fill" h={1} bg="${C.line}" />
    <Frame w="fill" flex="col" gap={8}>
      <Text ${D} weight="semibold" size={22} color="${C.ink}">Mighty</Text>
      <Text w="fill" ${T} size={14} lineHeight={22} color="${C.muted}">Aplikasi web PHP untuk tugas mata kuliah IPPL, semester 5.</Text>
    </Frame>
    <Frame w="fill" flex="row" gap={40}>
      <Frame flex="col" gap={4}>
        <Text ${T} size={13} weight="semibold" color="${C.muted}">Aplikasi</Text>
        <Frame h={44} flex="row" items="center"><Text ${T} size={15} color="${C.ink}">Coba aplikasi</Text></Frame>
        <Frame h={44} flex="row" items="center"><Text ${T} size={15} color="${C.ink}">Cara hitung</Text></Frame>
      </Frame>
      <Frame flex="col" gap={4}>
        <Text ${T} size={13} weight="semibold" color="${C.muted}">Proyek</Text>
        <Frame h={44} flex="row" items="center" gap={8}><Icon name="simple-icons:github" size={16} color="${C.ink}" /><Text ${T} size={15} color="${C.ink}">Kode di GitHub</Text></Frame>
        <Frame h={44} flex="row" items="center"><Text ${T} size={15} color="${C.ink}">Riwayat sesi chat</Text></Frame>
      </Frame>
    </Frame>
    <Text w="fill" ${T} size={12} lineHeight={18} color="${C.muted}">Font Red Hat oleh Red Hat, lisensi SIL Open Font License. Ikon Lucide, lisensi ISC.</Text>
  </Frame>
</Frame>`);
console.log('ok');
