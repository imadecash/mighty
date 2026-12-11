<Frame name="Isi kosong" w="fill" flex="col" gap={28}>
  <Frame name="Pesan" w="fill" flex="col" gap={10}>
    <Text size={16} font="Archivo" weight="semibold" color="var:warna/karet">Sesi berikutnya</Text>
    <Text font="Archivo Narrow" weight="bold" size={48} lineHeight={52} color="var:warna/besi">Belum ada saran</Text>
    <Text w="fill" size={16} font="Archivo" lineHeight={24} color="var:warna/besi">Catat set hari ini, lalu tekan Hitung beban berikutnya. Saran beban untuk sesi depan muncul di sini, lengkap dengan piring yang perlu dipasang.</Text>
  </Frame>
  <Frame name="Barbel kosong" w="fill" flex="col" gap={14}>
    <Frame name="Gambar barbel" w="fill" h={132} flex="row" items="center" justify="center">
      <Frame name="Ujung kiri" w={67} h={14} rounded={3} bg="var:warna/batang" />
      <Frame name="Kerah" w={12} h={30} rounded={2} bg="var:warna/besi" />
      <Frame name="Batang" w="fill" h={8} bg="var:warna/batang" />
      <Frame name="Kerah" w={12} h={30} rounded={2} bg="var:warna/besi" />
      <Frame name="Ujung kanan" w={67} h={14} rounded={3} bg="var:warna/batang" />
    </Frame>
    <Text size={14} font="Archivo" color="var:warna/karet">Batang kosong 20 kg</Text>
  </Frame>
  <Frame name="Garis" w="fill" h={1} bg="var:warna/garis" />
  <Text w="fill" size={15} font="Archivo" lineHeight={24} color="var:warna/karet">Grafik riwayat muncul setelah sesi pertama dihitung.</Text>
</Frame>
