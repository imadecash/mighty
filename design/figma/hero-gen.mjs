// Generates hero-a.jsx (light ground) and hero-b.jsx (dark ground) from one template.
import { writeFileSync } from 'node:fs';

const themes = {
  a: { name: 'Terang', page: '#EEEEEB', ink: '#1C1D1F', muted: '#5C5E62', line: '#D3D3CF', pillBg: '#E1E1DD',
       base: 'linear-gradient(180deg, #F1D2B6 0%, #EEEEEB 100%)', glow1: '#C2501B', glow2: '#F2A65A', glow3: '#E9D3B8', o1: 0.55, o2: 0.6, o3: 0.9,
       fade: 'linear-gradient(180deg, #EEEEEB00 0%, #EEEEEB 100%)', btn2: '#1C1D1F', btn2Stroke: '#1C1D1F' },
  b: { name: 'Gelap', page: '#141517', ink: '#EEEEEB', muted: '#A3A4A3', line: '#2E2F32', pillBg: '#232427',
       base: 'linear-gradient(180deg, #2A1A12 0%, #141517 100%)', glow1: '#C2501B', glow2: '#E8833A', glow3: '#5A2A14', o1: 0.75, o2: 0.5, o3: 0.9,
       fade: 'linear-gradient(180deg, #14151700 0%, #141517 100%)', btn2: '#EEEEEB', btn2Stroke: '#5C5E62' },
};

const D = 'font="Red Hat Display"', T = 'font="Red Hat Text"';

const row = (n, kg, rep) => `
        <Frame name="Set ${n}" w="fill" flex="row" items="center" gap={14}>
          <Text w={20} ${D} weight="medium" size={16} color="#1C1D1F">${n}</Text>
          <Frame w={112} h={40} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#D3D3CF" strokeWidth={1}><Text ${T} size={16} weight="medium" color="#1C1D1F">${kg}</Text><Text ${T} size={13} color="#5C5E62">kg</Text></Frame>
          <Frame w={88} h={40} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#D3D3CF" strokeWidth={1}><Text ${T} size={16} weight="medium" color="#1C1D1F">${rep}</Text><Text ${T} size={13} color="#5C5E62">rep</Text></Frame>
          <Icon name="lucide:circle-check" size={18} color="#2F7D4F" />
        </Frame>`;

const hero = t => `<Frame name="Hero v2 / ${t.name}" w={1440} h={900} flex="col" items="center" bg="${t.page}">
  <Frame name="Nav" w="fill" h={72} flex="row" items="center" justify="between" px={80}>
    <Text name="Logo" ${D} weight="semibold" size={22} color="${t.ink}">Naik Berapa?</Text>
    <Frame name="Tautan" flex="row" items="center" gap={36}>
      <Text ${T} size={15} weight="medium" color="${t.ink}">Coba aplikasi</Text>
      <Text ${T} size={15} weight="medium" color="${t.ink}">Cara hitung</Text>
      <Text ${T} size={15} weight="medium" color="${t.ink}">Tentang tugas</Text>
    </Frame>
    <Frame name="Tombol nav" h={40} px={18} flex="row" items="center" rounded={999} bg="#C2501B"><Text ${T} size={15} weight="medium" color="#FFFFFF">Hitung beban saya</Text></Frame>
  </Frame>
  <Frame name="Teks hero" w={880} flex="col" items="center" pt={48}>
    <Frame name="Pil" h={32} px={14} flex="row" items="center" gap={8} rounded={999} bg="${t.pillBg}">
      <Frame w={8} h={8} rounded={4} bg="#C2501B" />
      <Text ${T} size={14} weight="medium" color="${t.ink}">Tanpa daftar akun, data contoh sudah terisi</Text>
    </Frame>
    <Frame h={16} w={10} />
    <Text name="H1" w={760} align="center" ${D} weight="medium" size={72} lineHeight={74} letterSpacing={-2.5} color="${t.ink}">Catat set gym, tahu beban sesi depan</Text>
    <Frame h={16} w={10} />
    <Text name="Lead" w={600} align="center" ${T} size={20} lineHeight={30} color="${t.muted}">Isi beban dan repetisi hari ini, lalu lihat beban sesi depan beserta piring yang perlu dipasang di barbel.</Text>
    <Frame h={28} w={10} />
    <Frame name="Tombol" flex="row" gap={12}>
      <Frame h={44} px={22} flex="row" items="center" rounded={999} bg="#C2501B"><Text ${T} size={16} weight="medium" color="#FFFFFF">Hitung beban saya</Text></Frame>
      <Frame h={44} px={22} flex="row" items="center" rounded={999} stroke="${t.btn2Stroke}" strokeWidth={1}><Text ${T} size={16} weight="medium" color="${t.btn2}">Lihat cara hitung</Text></Frame>
    </Frame>
  </Frame>
  <Frame h={32} w={10} />
  <Frame name="Bingkai menyala" w={1280} h="fill" roundedTL={24} roundedTR={24} overflow="hidden" bg="${t.base}" noise="mono">
    <Ellipse name="Cahaya 1" w={760} h={420} x={-120} y={40} position="absolute" bg="${t.glow1}" opacity={${t.o1}} blur={160} />
    <Ellipse name="Cahaya 2" w={680} h={380} x={720} y={-90} position="absolute" bg="${t.glow2}" opacity={${t.o2}} blur={160} />
    <Ellipse name="Cahaya 3" w={520} h={300} x={420} y={160} position="absolute" bg="${t.glow3}" opacity={${t.o3}} blur={140} />
    <Frame name="Jendela app" w={880} x={200} y={32} position="absolute" flex="col" rounded={16} bg="#FBFBF9" shadow="0 24 64 #3A160033" overflow="hidden">
      <Frame name="Bilah" w="fill" h={52} flex="row" items="center" justify="between" px={24}>
        <Frame flex="row" items="center" gap={12}>
          <Text ${D} weight="medium" size={17} color="#1C1D1F">Bench Press</Text>
          <Text ${T} size={14} color="#5C5E62">Target 3 set, 6 sampai 8 repetisi</Text>
        </Frame>
        <Frame h={26} px={10} flex="row" items="center" rounded={999} bg="#EEEEEB"><Text ${T} size={12} weight="medium" color="#5C5E62">Data contoh</Text></Frame>
      </Frame>
      <Frame w="fill" h={1} bg="#E1E1DD" />
      <Frame name="Isi" w="fill" flex="row" gap={40} p={24}>
        <Frame name="Set hari ini" w="fill" flex="col" gap={10}>
          <Text ${T} size={13} weight="medium" color="#5C5E62">Set hari ini</Text>${row(1, '60', '8')}${row(2, '60', '8')}${row(3, '60', '8')}
        </Frame>
        <Frame name="Hasil" w={360} flex="col" gap={6}>
          <Text ${T} size={13} weight="medium" color="#5C5E62">Sesi berikutnya</Text>
          <Frame name="Angka" flex="row" items="end" gap={8}>
            <Text name="Beban berikutnya" ${D} weight="medium" size={76} lineHeight={76} letterSpacing={-2.5} color="#1C1D1F">62,5</Text>
            <Text ${D} weight="medium" size={28} lineHeight={44} color="#1C1D1F">kg</Text>
          </Frame>
          <Frame flex="row" items="center" gap={6}>
            <Icon name="lucide:trending-up" size={16} color="#B5461A" />
            <Text ${T} size={14} weight="medium" color="#B5461A">Naik 2,5 kg dari sesi lalu</Text>
          </Frame>
          <Frame name="Barbel" w="fill" h={64} flex="row" items="center">
            <Frame w={22} h={8} rounded={2} bg="#9AA1A8" />
            <Frame w={6} h={26} rounded={2} bg="#7D858C" />
            <Frame w={14} h={64} rounded={3} bg="#1F4FA8" />
            <Frame w={7} h={18} rounded={2} bg="#1C1D1F" />
            <Frame w="fill" h={5} bg="#9AA1A8" />
            <Frame w={7} h={18} rounded={2} bg="#1C1D1F" />
            <Frame w={14} h={64} rounded={3} bg="#1F4FA8" />
            <Frame w={6} h={26} rounded={2} bg="#7D858C" />
            <Frame w={22} h={8} rounded={2} bg="#9AA1A8" />
          </Frame>
        </Frame>
      </Frame>
    </Frame>
    <Frame name="Pudar" w={1280} h={90} x={0} y={314} position="absolute" bg="${t.fade}" />
  </Frame>
</Frame>`;

for (const [k, t] of Object.entries(themes)) writeFileSync(new URL(`hero-${k}.jsx`, import.meta.url), hero(t));
console.log('ok');
