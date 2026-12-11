// Sections 2-4 for Mighty (dark, accent Zamrud). Writes s2-coba.jsx, s3-cara.jsx, s4-penutup.jsx.
import { writeFileSync } from 'node:fs';

const C = {
  page: '#141517', ink: '#EEEEEB', muted: '#A3A4A3', line: '#2E2F32', panel: '#1C1D1F',
  acc: '#0A7F57', accLight: '#19C48A', accDeep: '#0A3D2C', accBase: '#0C2119',
  win: '#FBFBF9', winAlt: '#F1F2EE', wInk: '#1C1D1F', wMuted: '#5C5E62', wLine: '#DCDDD8',
  bar: '#9AA1A8', p20: '#1F4FA8', small: '#7D858C',
};
const D = 'font="Red Hat Display"', T = 'font="Red Hat Text"';
const w = (f, s) => writeFileSync(new URL(f, import.meta.url), s);

// ---------- Section 2: Coba aplikasi ----------
const item = (name, kg, active) => active
  ? `<Frame name="Item aktif" w="fill" h={44} flex="row" items="center" justify="between" pl={14} pr={12} rounded={8} bg="#FFFFFF" shadow="0 1 2 #1C1D1F14">
          <Frame w={3} h={20} rounded={2} bg="${C.acc}" position="absolute" x={0} y={12} />
          <Text ${T} size={15} weight="semibold" color="${C.wInk}">${name}</Text><Text ${T} size={13} color="${C.wMuted}">${kg}</Text></Frame>`
  : `<Frame name="Item" w="fill" h={44} flex="row" items="center" justify="between" px={14}><Text ${T} size={15} color="${C.wInk}">${name}</Text><Text ${T} size={13} color="${C.wMuted}">${kg}</Text></Frame>`;

const input = (val, unit, wd) => `<Frame w={${wd}} h={44} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="${C.wLine}" strokeWidth={1}><Text ${T} size={17} weight="medium" color="${C.wInk}">${val}</Text><Text ${T} size={13} color="${C.wMuted}">${unit}</Text></Frame>`;
const setRow = (n, last) => `
          <Frame name="Set ${n}" w="fill" flex="row" items="center" gap={16} py={8}>
            <Text w={28} ${D} weight="medium" size={18} color="${C.wInk}">${n}</Text>
            ${input('60', 'kg', 120)}
            ${input('8', 'rep', 96)}
            <Text w="fill" ${T} size={14} color="${C.wMuted}">Sesi lalu ${last}</Text>
            <Frame name="Hapus set" w={36} h={36} flex="row" items="center" justify="center" rounded={18}><Icon name="lucide:x" size={16} color="${C.wMuted}" /></Frame>
          </Frame>
          <Frame w="fill" h={1} bg="${C.wLine}" />`;
const bar = (v, d, h, next) => `<Frame flex="col" items="center" gap={6}><Text ${T} size={12} weight="${next ? 'semibold' : 'regular'}" color="${next ? C.acc : C.wMuted}">${v}</Text><Frame w={30} h={${h}} rounded={4} bg="${next ? C.acc : '#D3D3CF'}" /><Text ${T} size={11} weight="${next ? 'semibold' : 'regular'}" color="${next ? C.acc : C.wMuted}">${d}</Text></Frame>`;

w('s2-coba.jsx', `<Frame name="Mighty / 2 Coba aplikasi" w={1440} h={900} flex="col" items="center" bg="${C.page}" pt={88} gap={36}>
  <Frame name="Kepala section" w={1280} flex="row" items="end" justify="between">
    <Frame flex="col" gap={10} w={720}>
      <Text name="H2" w="fill" ${D} weight="medium" size={48} lineHeight={52} letterSpacing={-1.5} color="${C.ink}">Coba hitung beban dengan data contoh</Text>
      <Text w="fill" ${T} size={18} lineHeight={28} color="${C.muted}">Lima latihan dan enam sesi riwayat sudah terisi. Ubah angkanya, lalu tekan Hitung.</Text>
    </Frame>
    <Frame name="Atur ulang" h={40} px={16} flex="row" items="center" gap={8} rounded={999} stroke="${C.line}" strokeWidth={1}>
      <Icon name="lucide:rotate-ccw" size={16} color="${C.ink}" />
      <Text ${T} size={15} weight="medium" color="${C.ink}">Atur ulang data contoh</Text>
    </Frame>
  </Frame>
  <Frame name="Jendela app" w={1280} h={640} flex="row" rounded={20} bg="${C.win}" overflow="hidden" shadow="0 30 80 #00000066">
    <Frame name="Daftar latihan" w={248} h="fill" flex="col" gap={4} p={16} bg="${C.winAlt}">
      <Text ${T} size={13} weight="semibold" color="${C.wMuted}" w="fill">Latihan</Text>
      <Frame w={10} h={6} />
      ${item('Bench Press', '60 kg', true)}
      ${item('Squat', '90 kg')}
      ${item('Deadlift', '110 kg')}
      ${item('Overhead Press', '37,5 kg')}
      ${item('Barbell Row', '55 kg')}
      <Frame name="Tambah latihan" h={44} flex="row" items="center" gap={8} px={14}><Icon name="lucide:plus" size={16} color="${C.acc}" /><Text ${T} size={15} weight="medium" color="${C.acc}">Tambah latihan</Text></Frame>
    </Frame>
    <Frame name="Catatan" w="fill" h="fill" flex="col" gap={20} p={32}>
      <Frame flex="col" gap={6} w="fill">
        <Text ${D} weight="medium" size={34} lineHeight={40} letterSpacing={-0.8} color="${C.wInk}">Bench Press</Text>
        <Text w="fill" ${T} size={15} lineHeight={22} color="${C.wMuted}">Target 3 set, 6 sampai 8 repetisi. Sesi lalu Senin, 8 Desember.</Text>
      </Frame>
      <Frame name="Tabel set" w="fill" flex="col">
        <Frame w="fill" flex="row" gap={16} pb={8}>
          <Text w={28} ${T} size={12} weight="medium" color="${C.wMuted}">Set</Text>
          <Text w={120} ${T} size={12} weight="medium" color="${C.wMuted}">Beban</Text>
          <Text w={96} ${T} size={12} weight="medium" color="${C.wMuted}">Repetisi</Text>
        </Frame>
        <Frame w="fill" h={1} bg="${C.wLine}" />${setRow(1, '60 × 8')}${setRow(2, '60 × 8')}${setRow(3, '60 × 7')}
        <Frame name="Tambah set" h={44} flex="row" items="center" gap={8}><Icon name="lucide:plus" size={16} color="${C.acc}" /><Text ${T} size={15} weight="medium" color="${C.acc}">Tambah set</Text></Frame>
      </Frame>
      <Frame name="Tombol hitung" h={48} px={28} flex="row" items="center" rounded={999} bg="${C.acc}"><Text ${T} size={16} weight="medium" color="#FFFFFF">Hitung beban berikutnya</Text></Frame>
    </Frame>
    <Frame name="Hasil" w={420} h="fill" flex="col" gap={18} p={32} bg="${C.winAlt}">
      <Frame flex="col" gap={2} w="fill">
        <Text ${T} size={13} weight="semibold" color="${C.wMuted}">Sesi berikutnya</Text>
        <Frame name="Angka" flex="row" items="end" gap={8}>
          <Text name="Beban berikutnya" ${D} weight="medium" size={96} lineHeight={96} letterSpacing={-3} color="${C.wInk}">62,5</Text>
          <Text ${D} weight="medium" size={32} lineHeight={52} color="${C.wInk}">kg</Text>
        </Frame>
        <Frame flex="row" items="center" gap={6}><Icon name="lucide:trending-up" size={16} color="${C.acc}" /><Text ${T} size={14} weight="semibold" color="${C.acc}">Naik 2,5 kg, 3 set mulai dari 6 repetisi</Text></Frame>
      </Frame>
      <Frame name="Barbel" w="fill" h={84} flex="row" items="center">
        <Frame w={26} h={10} rounded={2} bg="${C.bar}" /><Frame w={7} h={34} rounded={2} bg="${C.small}" /><Frame w={18} h={84} rounded={3} bg="${C.p20}" /><Frame w={8} h={22} rounded={2} bg="${C.wInk}" />
        <Frame w="fill" h={6} bg="${C.bar}" />
        <Frame w={8} h={22} rounded={2} bg="${C.wInk}" /><Frame w={18} h={84} rounded={3} bg="${C.p20}" /><Frame w={7} h={34} rounded={2} bg="${C.small}" /><Frame w={26} h={10} rounded={2} bg="${C.bar}" />
      </Frame>
      <Frame flex="row" items="center" gap={14}>
        <Text ${T} size={13} color="${C.wMuted}">Per sisi</Text>
        <Frame flex="row" items="center" gap={6}><Frame w={10} h={10} rounded={2} bg="${C.p20}" /><Text ${T} size={13} weight="medium" color="${C.wInk}">20 kg</Text></Frame>
        <Frame flex="row" items="center" gap={6}><Frame w={10} h={10} rounded={2} bg="${C.small}" /><Text ${T} size={13} weight="medium" color="${C.wInk}">1,25 kg</Text></Frame>
        <Text ${T} size={13} color="${C.wMuted}">Batang 20 kg</Text>
      </Frame>
      <Frame w="fill" h={1} bg="${C.wLine}" />
      <Text w="fill" ${T} size={14} lineHeight={22} color="${C.wInk}">Ketiga set mencapai 8 repetisi, batas atas target. Beban naik sedikit dan repetisi kembali ke 6.</Text>
      <Frame name="Grafik" w="fill" h={128} flex="row" items="end" justify="between">
        ${bar('55', '20/11', 34)}${bar('57,5', '24/11', 52)}${bar('57,5', '27/11', 52)}${bar('57,5', '1/12', 52)}${bar('60', '4/12', 70)}${bar('60', '8/12', 70)}${bar('62,5', 'Depan', 88, true)}
      </Frame>
    </Frame>
  </Frame>
</Frame>`);

// ---------- Section 3: Cara hitung ----------
const lane = (title, rule, ex, active) => `<Frame name="Jalur ${title}" w={400} h={124} flex="col" gap={6} p={22} rounded={16} bg="${active ? '#10261D' : C.panel}" stroke="${active ? C.accLight : C.line}" strokeWidth={${active ? 1.5 : 1}}>
          <Frame w="fill" flex="row" items="center" justify="between">
            <Text ${D} weight="medium" size={26} lineHeight={30} color="${active ? C.accLight : C.ink}">${title}</Text>
            ${active ? `<Frame h={24} px={10} flex="row" items="center" rounded={999} bg="${C.accDeep}"><Text ${T} size={12} weight="semibold" color="${C.accLight}">Hasil contoh hari ini</Text></Frame>` : ''}
          </Frame>
          <Text w="fill" ${T} size={15} lineHeight={22} color="${C.ink}">${rule}</Text>
          <Text w="fill" ${T} size={13} lineHeight={20} color="${C.muted}">${ex}</Text>
        </Frame>`;

w('s3-cara.jsx', `<Frame name="Mighty / 3 Cara hitung" w={1440} h={900} flex="col" items="center" pt={96} gap={64} bg="linear-gradient(160deg, #0C2119 0%, #141517 55%)">
  <Frame name="Kepala section" w={1280} flex="col" gap={12}>
    <Text name="H2" w={760} ${D} weight="medium" size={48} lineHeight={52} letterSpacing={-1.5} color="${C.ink}">Satu aturan double progression, tiga kemungkinan hasil</Text>
    <Text w={640} ${T} size={18} lineHeight={28} color="${C.muted}">Mighty membandingkan repetisi hari ini dengan rentang target latihanmu, lalu memilih satu dari tiga jalur.</Text>
  </Frame>
  <Frame name="Diagram" w={1280} h={412} flex="row" items="center">
    <Frame name="Masukan" w={300} flex="col" gap={10} p={24} rounded={16} bg="${C.panel}" stroke="${C.line}" strokeWidth={1}>
      <Frame w={40} h={40} flex="row" items="center" justify="center" rounded={10} bg="#26272A"><Icon name="lucide:notebook-pen" size={20} color="${C.ink}" /></Frame>
      <Text ${D} weight="medium" size={22} color="${C.ink}">Set hari ini</Text>
      <Text w="fill" ${T} size={15} lineHeight={22} color="${C.muted}">Bench Press 60 kg dengan 8, 8, 8 repetisi</Text>
    </Frame>
    <Frame name="Garis 1" w={72} h={2} bg="${C.accLight}"><Ellipse w={8} h={8} position="absolute" x={30} y={-3} bg="${C.accLight}" /></Frame>
    <Frame name="Aturan" w={300} flex="col" gap={10} p={24} rounded={16} bg="${C.accDeep}" stroke="${C.acc}" strokeWidth={1}>
      <Frame w={40} h={40} flex="row" items="center" justify="center" rounded={10} bg="${C.acc}"><Icon name="lucide:scale" size={20} color="#FFFFFF" /></Frame>
      <Text ${D} weight="medium" size={22} color="${C.ink}">Cek rentang 6 sampai 8</Text>
      <Text w="fill" ${T} size={15} lineHeight={22} color="#C9D6CF">Semua set di batas atas? Ada yang di bawah batas bawah dua sesi berturut-turut?</Text>
    </Frame>
    <Frame name="Cabang" w={96} h={412}>
      <Frame w={48} h={2} position="absolute" x={0} y={205} bg="${C.accLight}" />
      <Frame w={2} h={288} position="absolute" x={47} y={62} bg="${C.line}" />
      <Frame w={2} h={144} position="absolute" x={47} y={62} bg="${C.accLight}" />
      <Frame w={49} h={2} position="absolute" x={47} y={62} bg="${C.accLight}" />
      <Frame w={49} h={2} position="absolute" x={47} y={205} bg="${C.line}" />
      <Frame w={49} h={2} position="absolute" x={47} y={348} bg="${C.line}" />
      <Ellipse w={8} h={8} position="absolute" x={66} y={59} bg="${C.accLight}" />
    </Frame>
    <Frame name="Jalur" w="fill" flex="col" gap={20} items="end">
      ${lane('Naik', 'Semua set mencapai batas atas: tambah 2,5 kg untuk tubuh atas, 5 kg untuk tubuh bawah.', '60 kg dengan 8, 8, 8 jadi 62,5 kg', true)}
      ${lane('Tetap', 'Belum semua set mencapai batas atas: beban sama, kejar satu repetisi lagi.', '60 kg dengan 8, 8, 7 tetap 60 kg')}
      ${lane('Turun', 'Dua sesi berturut-turut di bawah batas bawah: kurangi 10% supaya pulih.', '60 kg dengan 5, 5, 4 dua kali jadi 54 kg')}
    </Frame>
  </Frame>
</Frame>`);

// ---------- Section 4: Penutup + footer ----------
w('s4-penutup.jsx', `<Frame name="Mighty / 4 Penutup" w={1440} h={900} flex="col" items="center" bg="${C.page}" overflow="hidden">
  <Ellipse name="Halo" w={900} h={420} position="absolute" x={270} y={150} bg="${C.acc}" opacity={0.45} />
  <Frame name="Ajakan" w={1280} h="fill" flex="col" items="center" justify="center" gap={20}>
    <Text name="H2" w={820} align="center" ${D} weight="medium" size={64} lineHeight={68} letterSpacing={-2} color="${C.ink}">Sesi berikutnya dimulai dari catatan hari ini</Text>
    <Text w={560} align="center" ${T} size={18} lineHeight={28} color="${C.muted}">Tanpa akun dan tanpa unduhan. Data tersimpan di browser yang kamu pakai.</Text>
    <Frame h={8} w={10} />
    <Frame h={48} px={28} flex="row" items="center" rounded={999} bg="${C.acc}"><Text ${T} size={16} weight="medium" color="#FFFFFF">Hitung beban saya</Text></Frame>
  </Frame>
  <Frame name="Footer" w={1280} flex="col" gap={28} pb={48}>
    <Frame w="fill" h={1} bg="${C.line}" />
    <Frame w="fill" flex="row" justify="between" items="start">
      <Frame flex="col" gap={8} w={420}>
        <Text ${D} weight="semibold" size={22} color="${C.ink}">Mighty</Text>
        <Text w="fill" ${T} size={14} lineHeight={22} color="${C.muted}">Aplikasi web PHP untuk tugas mata kuliah IPPL, semester 5.</Text>
      </Frame>
      <Frame flex="row" gap={64}>
        <Frame flex="col" gap={12}>
          <Text ${T} size={13} weight="semibold" color="${C.muted}">Aplikasi</Text>
          <Text ${T} size={15} color="${C.ink}">Coba aplikasi</Text>
          <Text ${T} size={15} color="${C.ink}">Cara hitung</Text>
        </Frame>
        <Frame flex="col" gap={12}>
          <Text ${T} size={13} weight="semibold" color="${C.muted}">Proyek</Text>
          <Frame flex="row" items="center" gap={8}><Icon name="simple-icons:github" size={16} color="${C.ink}" /><Text ${T} size={15} color="${C.ink}">Kode di GitHub</Text></Frame>
          <Text ${T} size={15} color="${C.ink}">Riwayat sesi chat</Text>
        </Frame>
      </Frame>
    </Frame>
    <Text ${T} size={13} color="${C.muted}">Font Red Hat oleh Red Hat, lisensi SIL Open Font License. Ikon Lucide, lisensi ISC.</Text>
  </Frame>
</Frame>`);
console.log('ok');
