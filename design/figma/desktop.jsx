<Frame name="Desktop / Hasil" w={1440} h={960} flex="col" bg="var:warna/kapur">
  <Frame name="Header" w="fill" h={72} flex="row" items="center" justify="between" px={40}>
    <Text name="Logo" font="Archivo Narrow" weight="bold" size={26} color="var:warna/besi">Naik Berapa?</Text>
    <Frame name="Header aksi" flex="row" items="center" gap={20}>
      <Text size={14} font="Archivo" color="var:warna/karet">Memakai data contoh, tersimpan di browser ini</Text>
      <Frame name="Tombol atur ulang" flex="row" items="center" gap={8} px={14} h={36} rounded={6} stroke="var:warna/garis" strokeWidth={1}>
        <Icon name="lucide:rotate-ccw" size={16} color="var:warna/besi" />
        <Text size={14} font="Archivo" weight="medium" color="var:warna/besi">Atur ulang data</Text>
      </Frame>
    </Frame>
  </Frame>
  <Frame name="Garis header" w="fill" h={1} bg="var:warna/garis" />

  <Frame name="Isi" w="fill" h="fill" flex="row">
    <Frame name="Daftar latihan" w={264} h="fill" flex="col" gap={4} pt={32} px={24}>
      <Text size={14} font="Archivo" weight="semibold" color="var:warna/karet" pb={8}>Latihan</Text>
      <Frame name="Item aktif" w="fill" flex="row" items="center" justify="between" h={48} pl={14} pr={12} rounded={6} bg="var:warna/kertas">
        <Frame name="Penanda aktif" w={4} h={24} rounded={2} bg="var:warna/besi" position="absolute" x={0} y={12} />
        <Text size={16} font="Archivo" weight="semibold" color="var:warna/besi">Bench Press</Text>
        <Text size={14} font="Archivo" color="var:warna/karet">60 kg</Text>
      </Frame>
      <Frame name="Item" w="fill" flex="row" items="center" justify="between" h={48} px={14}>
        <Text size={16} font="Archivo" color="var:warna/besi">Squat</Text>
        <Text size={14} font="Archivo" color="var:warna/karet">90 kg</Text>
      </Frame>
      <Frame name="Item" w="fill" flex="row" items="center" justify="between" h={48} px={14}>
        <Text size={16} font="Archivo" color="var:warna/besi">Deadlift</Text>
        <Text size={14} font="Archivo" color="var:warna/karet">110 kg</Text>
      </Frame>
      <Frame name="Item" w="fill" flex="row" items="center" justify="between" h={48} px={14}>
        <Text size={16} font="Archivo" color="var:warna/besi">Overhead Press</Text>
        <Text size={14} font="Archivo" color="var:warna/karet">37,5 kg</Text>
      </Frame>
      <Frame name="Item" w="fill" flex="row" items="center" justify="between" h={48} px={14}>
        <Text size={16} font="Archivo" color="var:warna/besi">Barbell Row</Text>
        <Text size={14} font="Archivo" color="var:warna/karet">55 kg</Text>
      </Frame>
      <Frame name="Tambah latihan" flex="row" items="center" gap={8} h={44} px={14} mt={8}>
        <Icon name="lucide:plus" size={16} color="var:warna/besi" />
        <Text size={15} font="Archivo" weight="medium" color="var:warna/besi">Tambah latihan</Text>
      </Frame>
    </Frame>
    <Frame name="Garis kiri" w={1} h="fill" bg="var:warna/garis" />

    <Frame name="Catatan hari ini" w="fill" h="fill" flex="col" gap={32} pt={32} px={48}>
      <Frame name="Judul latihan" w="fill" flex="col" gap={8}>
        <Text font="Archivo Narrow" weight="bold" size={48} lineHeight={52} color="var:warna/besi">Bench Press</Text>
        <Text size={16} font="Archivo" lineHeight={24} color="var:warna/karet" w="fill">Target 3 set, 6 sampai 8 repetisi. Sesi lalu Senin, 8 Desember: 60 kg dengan 8, 8, 7 repetisi.</Text>
      </Frame>

      <Frame name="Tabel set" w="fill" flex="col">
        <Frame name="Kepala tabel" w="fill" flex="row" items="center" gap={16} pb={10}>
          <Text w={40} size={13} font="Archivo" weight="medium" color="var:warna/karet">Set</Text>
          <Text w={152} size={13} font="Archivo" weight="medium" color="var:warna/karet">Beban</Text>
          <Text w={140} size={13} font="Archivo" weight="medium" color="var:warna/karet">Repetisi</Text>
          <Text w="fill" size={13} font="Archivo" weight="medium" color="var:warna/karet">Sesi lalu</Text>
        </Frame>
        <Frame name="Garis" w="fill" h={1} bg="var:warna/garis" />
        <Frame name="Set 1" w="fill" flex="row" items="center" gap={16} py={12}>
          <Text w={40} font="Archivo Narrow" weight="bold" size={22} color="var:warna/besi">1</Text>
          <Frame w={152} flex="row" items="center" gap={8}>
            <Frame name="Input beban" w={104} h={48} flex="row" items="center" px={14} rounded={6} bg="var:warna/kertas" stroke="var:warna/garis" strokeWidth={1}><Text size={18} font="Archivo" weight="medium" color="var:warna/besi">60</Text></Frame>
            <Text size={15} font="Archivo" color="var:warna/karet">kg</Text>
          </Frame>
          <Frame w={140} flex="row" items="center" gap={8}>
            <Frame name="Input repetisi" w={80} h={48} flex="row" items="center" px={14} rounded={6} bg="var:warna/kertas" stroke="var:warna/garis" strokeWidth={1}><Text size={18} font="Archivo" weight="medium" color="var:warna/besi">8</Text></Frame>
            <Text size={15} font="Archivo" color="var:warna/karet">rep</Text>
          </Frame>
          <Text w="fill" size={15} font="Archivo" color="var:warna/karet">60 kg × 8</Text>
          <Icon name="lucide:x" size={18} color="var:warna/karet" />
        </Frame>
        <Frame name="Garis" w="fill" h={1} bg="var:warna/garis" />
        <Frame name="Set 2" w="fill" flex="row" items="center" gap={16} py={12}>
          <Text w={40} font="Archivo Narrow" weight="bold" size={22} color="var:warna/besi">2</Text>
          <Frame w={152} flex="row" items="center" gap={8}>
            <Frame name="Input beban" w={104} h={48} flex="row" items="center" px={14} rounded={6} bg="var:warna/kertas" stroke="var:warna/garis" strokeWidth={1}><Text size={18} font="Archivo" weight="medium" color="var:warna/besi">60</Text></Frame>
            <Text size={15} font="Archivo" color="var:warna/karet">kg</Text>
          </Frame>
          <Frame w={140} flex="row" items="center" gap={8}>
            <Frame name="Input repetisi" w={80} h={48} flex="row" items="center" px={14} rounded={6} bg="var:warna/kertas" stroke="var:warna/garis" strokeWidth={1}><Text size={18} font="Archivo" weight="medium" color="var:warna/besi">8</Text></Frame>
            <Text size={15} font="Archivo" color="var:warna/karet">rep</Text>
          </Frame>
          <Text w="fill" size={15} font="Archivo" color="var:warna/karet">60 kg × 8</Text>
          <Icon name="lucide:x" size={18} color="var:warna/karet" />
        </Frame>
        <Frame name="Garis" w="fill" h={1} bg="var:warna/garis" />
        <Frame name="Set 3" w="fill" flex="row" items="center" gap={16} py={12}>
          <Text w={40} font="Archivo Narrow" weight="bold" size={22} color="var:warna/besi">3</Text>
          <Frame w={152} flex="row" items="center" gap={8}>
            <Frame name="Input beban" w={104} h={48} flex="row" items="center" px={14} rounded={6} bg="var:warna/kertas" stroke="var:warna/besi" strokeWidth={2}><Text size={18} font="Archivo" weight="medium" color="var:warna/besi">60</Text></Frame>
            <Text size={15} font="Archivo" color="var:warna/karet">kg</Text>
          </Frame>
          <Frame w={140} flex="row" items="center" gap={8}>
            <Frame name="Input repetisi" w={80} h={48} flex="row" items="center" px={14} rounded={6} bg="var:warna/kertas" stroke="var:warna/garis" strokeWidth={1}><Text size={18} font="Archivo" weight="medium" color="var:warna/besi">8</Text></Frame>
            <Text size={15} font="Archivo" color="var:warna/karet">rep</Text>
          </Frame>
          <Text w="fill" size={15} font="Archivo" color="var:warna/karet">60 kg × 7</Text>
          <Icon name="lucide:x" size={18} color="var:warna/karet" />
        </Frame>
        <Frame name="Garis" w="fill" h={1} bg="var:warna/garis" />
        <Frame name="Tambah set" flex="row" items="center" gap={8} h={48}>
          <Icon name="lucide:plus" size={16} color="var:warna/besi" />
          <Text size={15} font="Archivo" weight="medium" color="var:warna/besi">Tambah set</Text>
        </Frame>
      </Frame>

      <Frame name="Tombol hitung" w={360} h={52} flex="row" items="center" justify="center" rounded={6} bg="var:warna/besi">
        <Text size={16} font="Archivo" weight="semibold" color="var:warna/kapur">Hitung beban berikutnya</Text>
      </Frame>
    </Frame>

    <Frame name="Panel hasil" w={536} h="fill" flex="col" pt={24} pr={24} pb={24}>
      <Frame name="Lembar hasil" w="fill" h="fill" flex="col" gap={28} p={36} rounded={12} bg="var:warna/kertas">
        <Frame name="Angka" w="fill" flex="col" gap={4}>
          <Text size={16} font="Archivo" weight="semibold" color="var:warna/karet">Sesi berikutnya</Text>
          <Frame flex="row" items="end" gap={10}>
            <Text name="Beban berikutnya" font="Archivo Narrow" weight="bold" size={128} lineHeight={120} color="var:warna/besi">62,5</Text>
            <Text font="Archivo Narrow" weight="semibold" size={40} lineHeight={56} color="var:warna/besi">kg</Text>
          </Frame>
          <Text size={18} font="Archivo" weight="medium" color="var:warna/besi">3 set, mulai dari 6 repetisi</Text>
        </Frame>

        <Frame name="Barbel" w="fill" flex="col" gap={14}>
          <Frame name="Gambar barbel" w="fill" h={132} flex="row" items="center" justify="center">
            <Frame name="Ujung kiri" w={36} h={14} rounded={3} bg="var:warna/batang" />
            <Frame name="Piring 1,25" w={9} h={52} rounded={3} bg="var:piring/kecil" />
            <Frame name="Piring 20" w={22} h={132} rounded={4} bg="var:piring/20kg" />
            <Frame name="Kerah" w={12} h={30} rounded={2} bg="var:warna/besi" />
            <Frame name="Batang" w="fill" h={8} bg="var:warna/batang" />
            <Frame name="Kerah" w={12} h={30} rounded={2} bg="var:warna/besi" />
            <Frame name="Piring 20" w={22} h={132} rounded={4} bg="var:piring/20kg" />
            <Frame name="Piring 1,25" w={9} h={52} rounded={3} bg="var:piring/kecil" />
            <Frame name="Ujung kanan" w={36} h={14} rounded={3} bg="var:warna/batang" />
          </Frame>
          <Frame name="Keterangan piring" w="fill" flex="row" items="center" gap={18}>
            <Text size={14} font="Archivo" color="var:warna/karet">Pasang per sisi:</Text>
            <Frame flex="row" items="center" gap={6}><Frame w={10} h={10} rounded={2} bg="var:piring/20kg" /><Text size={14} font="Archivo" weight="medium" color="var:warna/besi">20 kg</Text></Frame>
            <Frame flex="row" items="center" gap={6}><Frame w={10} h={10} rounded={2} bg="var:piring/kecil" /><Text size={14} font="Archivo" weight="medium" color="var:warna/besi">1,25 kg</Text></Frame>
            <Text size={14} font="Archivo" color="var:warna/karet">Batang 20 kg</Text>
          </Frame>
        </Frame>

        <Frame name="Garis" w="fill" h={1} bg="var:warna/garis" />

        <Frame name="Alasan" w="fill" flex="col" gap={10}>
          <Text size={16} font="Archivo" weight="semibold" color="var:warna/besi">Kenapa naik 2,5 kg</Text>
          <Text size={15} font="Archivo" lineHeight={24} color="var:warna/besi" w="fill">Ketiga set hari ini mencapai 8 repetisi, batas atas target kamu. Beban dinaikkan sedikit dan repetisi kembali ke 6, lalu naikkan lagi pelan-pelan sampai 8.</Text>
        </Frame>

        <Frame name="Riwayat" w="fill" flex="col" gap={14}>
          <Text size={14} font="Archivo" weight="semibold" color="var:warna/karet">Beban 6 sesi terakhir</Text>
          <Frame name="Grafik" w="fill" h={150} flex="row" items="end" justify="between">
            <Frame flex="col" items="center" gap={6}><Text size={12} font="Archivo" color="var:warna/karet">55</Text><Frame w={34} h={50} rounded={3} bg="var:warna/garis" /><Text size={12} font="Archivo" color="var:warna/karet">20 Nov</Text></Frame>
            <Frame flex="col" items="center" gap={6}><Text size={12} font="Archivo" color="var:warna/karet">57,5</Text><Frame w={34} h={72} rounded={3} bg="var:warna/garis" /><Text size={12} font="Archivo" color="var:warna/karet">24 Nov</Text></Frame>
            <Frame flex="col" items="center" gap={6}><Text size={12} font="Archivo" color="var:warna/karet">57,5</Text><Frame w={34} h={72} rounded={3} bg="var:warna/garis" /><Text size={12} font="Archivo" color="var:warna/karet">27 Nov</Text></Frame>
            <Frame flex="col" items="center" gap={6}><Text size={12} font="Archivo" color="var:warna/karet">57,5</Text><Frame w={34} h={72} rounded={3} bg="var:warna/garis" /><Text size={12} font="Archivo" color="var:warna/karet">1 Des</Text></Frame>
            <Frame flex="col" items="center" gap={6}><Text size={12} font="Archivo" color="var:warna/karet">60</Text><Frame w={34} h={94} rounded={3} bg="var:warna/karet" /><Text size={12} font="Archivo" color="var:warna/karet">4 Des</Text></Frame>
            <Frame flex="col" items="center" gap={6}><Text size={12} font="Archivo" color="var:warna/karet">60</Text><Frame w={34} h={94} rounded={3} bg="var:warna/karet" /><Text size={12} font="Archivo" color="var:warna/karet">8 Des</Text></Frame>
            <Frame flex="col" items="center" gap={6}><Text size={12} font="Archivo" weight="semibold" color="var:warna/besi">62,5</Text><Frame w={34} h={116} rounded={3} bg="var:warna/besi" /><Text size={12} font="Archivo" weight="semibold" color="var:warna/besi">Berikutnya</Text></Frame>
          </Frame>
        </Frame>
      </Frame>
    </Frame>
  </Frame>
</Frame>
