<Frame name="Mighty / 2 Coba aplikasi" w={1440} h={900} flex="col" items="center" bg="#141517" pt={88} gap={36}>
  <Frame name="Kepala section" w={1280} flex="row" items="end" justify="between">
    <Frame flex="col" gap={10} w={720}>
      <Text name="H2" w="fill" font="Red Hat Display" weight="medium" size={48} lineHeight={52} letterSpacing={-1.5} color="#EEEEEB">Coba hitung beban dengan data contoh</Text>
      <Text w="fill" font="Red Hat Text" size={18} lineHeight={28} color="#A3A4A3">Lima latihan dan enam sesi riwayat sudah terisi. Ubah angkanya, lalu tekan Hitung.</Text>
    </Frame>
    <Frame name="Atur ulang" h={40} px={16} flex="row" items="center" gap={8} rounded={999} stroke="#2E2F32" strokeWidth={1}>
      <Icon name="lucide:rotate-ccw" size={16} color="#EEEEEB" />
      <Text font="Red Hat Text" size={15} weight="medium" color="#EEEEEB">Atur ulang data contoh</Text>
    </Frame>
  </Frame>
  <Frame name="Jendela app" w={1280} h={640} flex="row" rounded={20} bg="#FBFBF9" overflow="hidden" shadow="0 30 80 #00000066">
    <Frame name="Daftar latihan" w={248} h="fill" flex="col" gap={4} p={16} bg="#F1F2EE">
      <Text font="Red Hat Text" size={13} weight="semibold" color="#5C5E62" w="fill">Latihan</Text>
      <Frame w={10} h={6} />
      <Frame name="Item aktif" w="fill" h={44} flex="row" items="center" justify="between" pl={14} pr={12} rounded={8} bg="#FFFFFF" shadow="0 1 2 #1C1D1F14">
          <Frame w={3} h={20} rounded={2} bg="#0A7F57" position="absolute" x={0} y={12} />
          <Text font="Red Hat Text" size={15} weight="semibold" color="#1C1D1F">Bench Press</Text><Text font="Red Hat Text" size={13} color="#5C5E62">60 kg</Text></Frame>
      <Frame name="Item" w="fill" h={44} flex="row" items="center" justify="between" px={14}><Text font="Red Hat Text" size={15} color="#1C1D1F">Squat</Text><Text font="Red Hat Text" size={13} color="#5C5E62">90 kg</Text></Frame>
      <Frame name="Item" w="fill" h={44} flex="row" items="center" justify="between" px={14}><Text font="Red Hat Text" size={15} color="#1C1D1F">Deadlift</Text><Text font="Red Hat Text" size={13} color="#5C5E62">110 kg</Text></Frame>
      <Frame name="Item" w="fill" h={44} flex="row" items="center" justify="between" px={14}><Text font="Red Hat Text" size={15} color="#1C1D1F">Overhead Press</Text><Text font="Red Hat Text" size={13} color="#5C5E62">37,5 kg</Text></Frame>
      <Frame name="Item" w="fill" h={44} flex="row" items="center" justify="between" px={14}><Text font="Red Hat Text" size={15} color="#1C1D1F">Barbell Row</Text><Text font="Red Hat Text" size={13} color="#5C5E62">55 kg</Text></Frame>
      <Frame name="Tambah latihan" h={44} flex="row" items="center" gap={8} px={14}><Icon name="lucide:plus" size={16} color="#0A7F57" /><Text font="Red Hat Text" size={15} weight="medium" color="#0A7F57">Tambah latihan</Text></Frame>
    </Frame>
    <Frame name="Catatan" w="fill" h="fill" flex="col" gap={20} p={32}>
      <Frame flex="col" gap={6} w="fill">
        <Text font="Red Hat Display" weight="medium" size={34} lineHeight={40} letterSpacing={-0.8} color="#1C1D1F">Bench Press</Text>
        <Text w="fill" font="Red Hat Text" size={15} lineHeight={22} color="#5C5E62">Target 3 set, 6 sampai 8 repetisi. Sesi lalu Senin, 8 Desember.</Text>
      </Frame>
      <Frame name="Tabel set" w="fill" flex="col">
        <Frame w="fill" flex="row" gap={16} pb={8}>
          <Text w={28} font="Red Hat Text" size={12} weight="medium" color="#5C5E62">Set</Text>
          <Text w={120} font="Red Hat Text" size={12} weight="medium" color="#5C5E62">Beban</Text>
          <Text w={96} font="Red Hat Text" size={12} weight="medium" color="#5C5E62">Repetisi</Text>
        </Frame>
        <Frame w="fill" h={1} bg="#DCDDD8" />
          <Frame name="Set 1" w="fill" flex="row" items="center" gap={16} py={8}>
            <Text w={28} font="Red Hat Display" weight="medium" size={18} color="#1C1D1F">1</Text>
            <Frame w={120} h={44} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#DCDDD8" strokeWidth={1}><Text font="Red Hat Text" size={17} weight="medium" color="#1C1D1F">60</Text><Text font="Red Hat Text" size={13} color="#5C5E62">kg</Text></Frame>
            <Frame w={96} h={44} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#DCDDD8" strokeWidth={1}><Text font="Red Hat Text" size={17} weight="medium" color="#1C1D1F">8</Text><Text font="Red Hat Text" size={13} color="#5C5E62">rep</Text></Frame>
            <Text w="fill" font="Red Hat Text" size={14} color="#5C5E62">Sesi lalu 60 × 8</Text>
            <Frame name="Hapus set" w={36} h={36} flex="row" items="center" justify="center" rounded={18}><Icon name="lucide:x" size={16} color="#5C5E62" /></Frame>
          </Frame>
          <Frame w="fill" h={1} bg="#DCDDD8" />
          <Frame name="Set 2" w="fill" flex="row" items="center" gap={16} py={8}>
            <Text w={28} font="Red Hat Display" weight="medium" size={18} color="#1C1D1F">2</Text>
            <Frame w={120} h={44} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#DCDDD8" strokeWidth={1}><Text font="Red Hat Text" size={17} weight="medium" color="#1C1D1F">60</Text><Text font="Red Hat Text" size={13} color="#5C5E62">kg</Text></Frame>
            <Frame w={96} h={44} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#DCDDD8" strokeWidth={1}><Text font="Red Hat Text" size={17} weight="medium" color="#1C1D1F">8</Text><Text font="Red Hat Text" size={13} color="#5C5E62">rep</Text></Frame>
            <Text w="fill" font="Red Hat Text" size={14} color="#5C5E62">Sesi lalu 60 × 8</Text>
            <Frame name="Hapus set" w={36} h={36} flex="row" items="center" justify="center" rounded={18}><Icon name="lucide:x" size={16} color="#5C5E62" /></Frame>
          </Frame>
          <Frame w="fill" h={1} bg="#DCDDD8" />
          <Frame name="Set 3" w="fill" flex="row" items="center" gap={16} py={8}>
            <Text w={28} font="Red Hat Display" weight="medium" size={18} color="#1C1D1F">3</Text>
            <Frame w={120} h={44} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#DCDDD8" strokeWidth={1}><Text font="Red Hat Text" size={17} weight="medium" color="#1C1D1F">60</Text><Text font="Red Hat Text" size={13} color="#5C5E62">kg</Text></Frame>
            <Frame w={96} h={44} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#DCDDD8" strokeWidth={1}><Text font="Red Hat Text" size={17} weight="medium" color="#1C1D1F">8</Text><Text font="Red Hat Text" size={13} color="#5C5E62">rep</Text></Frame>
            <Text w="fill" font="Red Hat Text" size={14} color="#5C5E62">Sesi lalu 60 × 7</Text>
            <Frame name="Hapus set" w={36} h={36} flex="row" items="center" justify="center" rounded={18}><Icon name="lucide:x" size={16} color="#5C5E62" /></Frame>
          </Frame>
          <Frame w="fill" h={1} bg="#DCDDD8" />
        <Frame name="Tambah set" h={44} flex="row" items="center" gap={8}><Icon name="lucide:plus" size={16} color="#0A7F57" /><Text font="Red Hat Text" size={15} weight="medium" color="#0A7F57">Tambah set</Text></Frame>
      </Frame>
      <Frame name="Tombol hitung" h={48} px={28} flex="row" items="center" rounded={999} bg="#0A7F57"><Text font="Red Hat Text" size={16} weight="medium" color="#FFFFFF">Hitung beban berikutnya</Text></Frame>
    </Frame>
    <Frame name="Hasil" w={420} h="fill" flex="col" gap={18} p={32} bg="#F1F2EE">
      <Frame flex="col" gap={2} w="fill">
        <Text font="Red Hat Text" size={13} weight="semibold" color="#5C5E62">Sesi berikutnya</Text>
        <Frame name="Angka" flex="row" items="end" gap={8}>
          <Text name="Beban berikutnya" font="Red Hat Display" weight="medium" size={96} lineHeight={96} letterSpacing={-3} color="#1C1D1F">62,5</Text>
          <Text font="Red Hat Display" weight="medium" size={32} lineHeight={52} color="#1C1D1F">kg</Text>
        </Frame>
        <Frame flex="row" items="center" gap={6}><Icon name="lucide:trending-up" size={16} color="#0A7F57" /><Text font="Red Hat Text" size={14} weight="semibold" color="#0A7F57">Naik 2,5 kg, 3 set mulai dari 6 repetisi</Text></Frame>
      </Frame>
      <Frame name="Barbel" w="fill" h={84} flex="row" items="center">
        <Frame w={26} h={10} rounded={2} bg="#9AA1A8" /><Frame w={7} h={34} rounded={2} bg="#7D858C" /><Frame w={18} h={84} rounded={3} bg="#1F4FA8" /><Frame w={8} h={22} rounded={2} bg="#1C1D1F" />
        <Frame w="fill" h={6} bg="#9AA1A8" />
        <Frame w={8} h={22} rounded={2} bg="#1C1D1F" /><Frame w={18} h={84} rounded={3} bg="#1F4FA8" /><Frame w={7} h={34} rounded={2} bg="#7D858C" /><Frame w={26} h={10} rounded={2} bg="#9AA1A8" />
      </Frame>
      <Frame flex="row" items="center" gap={14}>
        <Text font="Red Hat Text" size={13} color="#5C5E62">Per sisi</Text>
        <Frame flex="row" items="center" gap={6}><Frame w={10} h={10} rounded={2} bg="#1F4FA8" /><Text font="Red Hat Text" size={13} weight="medium" color="#1C1D1F">20 kg</Text></Frame>
        <Frame flex="row" items="center" gap={6}><Frame w={10} h={10} rounded={2} bg="#7D858C" /><Text font="Red Hat Text" size={13} weight="medium" color="#1C1D1F">1,25 kg</Text></Frame>
        <Text font="Red Hat Text" size={13} color="#5C5E62">Batang 20 kg</Text>
      </Frame>
      <Frame w="fill" h={1} bg="#DCDDD8" />
      <Text w="fill" font="Red Hat Text" size={14} lineHeight={22} color="#1C1D1F">Ketiga set mencapai 8 repetisi, batas atas target. Beban naik sedikit dan repetisi kembali ke 6.</Text>
      <Frame name="Grafik" w="fill" h={128} flex="row" items="end" justify="between">
        <Frame flex="col" items="center" gap={6}><Text font="Red Hat Text" size={12} weight="regular" color="#5C5E62">55</Text><Frame w={30} h={34} rounded={4} bg="#D3D3CF" /><Text font="Red Hat Text" size={11} weight="regular" color="#5C5E62">20/11</Text></Frame><Frame flex="col" items="center" gap={6}><Text font="Red Hat Text" size={12} weight="regular" color="#5C5E62">57,5</Text><Frame w={30} h={52} rounded={4} bg="#D3D3CF" /><Text font="Red Hat Text" size={11} weight="regular" color="#5C5E62">24/11</Text></Frame><Frame flex="col" items="center" gap={6}><Text font="Red Hat Text" size={12} weight="regular" color="#5C5E62">57,5</Text><Frame w={30} h={52} rounded={4} bg="#D3D3CF" /><Text font="Red Hat Text" size={11} weight="regular" color="#5C5E62">27/11</Text></Frame><Frame flex="col" items="center" gap={6}><Text font="Red Hat Text" size={12} weight="regular" color="#5C5E62">57,5</Text><Frame w={30} h={52} rounded={4} bg="#D3D3CF" /><Text font="Red Hat Text" size={11} weight="regular" color="#5C5E62">1/12</Text></Frame><Frame flex="col" items="center" gap={6}><Text font="Red Hat Text" size={12} weight="regular" color="#5C5E62">60</Text><Frame w={30} h={70} rounded={4} bg="#D3D3CF" /><Text font="Red Hat Text" size={11} weight="regular" color="#5C5E62">4/12</Text></Frame><Frame flex="col" items="center" gap={6}><Text font="Red Hat Text" size={12} weight="regular" color="#5C5E62">60</Text><Frame w={30} h={70} rounded={4} bg="#D3D3CF" /><Text font="Red Hat Text" size={11} weight="regular" color="#5C5E62">8/12</Text></Frame><Frame flex="col" items="center" gap={6}><Text font="Red Hat Text" size={12} weight="semibold" color="#0A7F57">62,5</Text><Frame w={30} h={88} rounded={4} bg="#0A7F57" /><Text font="Red Hat Text" size={11} weight="semibold" color="#0A7F57">Depan</Text></Frame>
      </Frame>
    </Frame>
  </Frame>
</Frame>