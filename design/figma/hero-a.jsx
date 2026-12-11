<Frame name="Hero v2 / Terang" w={1440} h={900} flex="col" items="center" bg="#EEEEEB">
  <Frame name="Nav" w="fill" h={72} flex="row" items="center" justify="between" px={80}>
    <Text name="Logo" font="Red Hat Display" weight="semibold" size={22} color="#1C1D1F">Naik Berapa?</Text>
    <Frame name="Tautan" flex="row" items="center" gap={36}>
      <Text font="Red Hat Text" size={15} weight="medium" color="#1C1D1F">Coba aplikasi</Text>
      <Text font="Red Hat Text" size={15} weight="medium" color="#1C1D1F">Cara hitung</Text>
      <Text font="Red Hat Text" size={15} weight="medium" color="#1C1D1F">Tentang tugas</Text>
    </Frame>
    <Frame name="Tombol nav" h={40} px={18} flex="row" items="center" rounded={999} bg="#C2501B"><Text font="Red Hat Text" size={15} weight="medium" color="#FFFFFF">Hitung beban saya</Text></Frame>
  </Frame>
  <Frame name="Teks hero" w={880} flex="col" items="center" pt={48}>
    <Frame name="Pil" h={32} px={14} flex="row" items="center" gap={8} rounded={999} bg="#E1E1DD">
      <Frame w={8} h={8} rounded={4} bg="#C2501B" />
      <Text font="Red Hat Text" size={14} weight="medium" color="#1C1D1F">Tanpa daftar akun, data contoh sudah terisi</Text>
    </Frame>
    <Frame h={16} w={10} />
    <Text name="H1" w={760} align="center" font="Red Hat Display" weight="medium" size={72} lineHeight={74} letterSpacing={-2.5} color="#1C1D1F">Catat set gym, tahu beban sesi depan</Text>
    <Frame h={16} w={10} />
    <Text name="Lead" w={600} align="center" font="Red Hat Text" size={20} lineHeight={30} color="#5C5E62">Isi beban dan repetisi hari ini, lalu lihat beban sesi depan beserta piring yang perlu dipasang di barbel.</Text>
    <Frame h={28} w={10} />
    <Frame name="Tombol" flex="row" gap={12}>
      <Frame h={44} px={22} flex="row" items="center" rounded={999} bg="#C2501B"><Text font="Red Hat Text" size={16} weight="medium" color="#FFFFFF">Hitung beban saya</Text></Frame>
      <Frame h={44} px={22} flex="row" items="center" rounded={999} stroke="#1C1D1F" strokeWidth={1}><Text font="Red Hat Text" size={16} weight="medium" color="#1C1D1F">Lihat cara hitung</Text></Frame>
    </Frame>
  </Frame>
  <Frame h={32} w={10} />
  <Frame name="Bingkai menyala" w={1280} h="fill" roundedTL={24} roundedTR={24} overflow="hidden" bg="linear-gradient(180deg, #F1D2B6 0%, #EEEEEB 100%)" noise="mono">
    <Ellipse name="Cahaya 1" w={760} h={420} x={-120} y={40} position="absolute" bg="#C2501B" opacity={0.55} blur={160} />
    <Ellipse name="Cahaya 2" w={680} h={380} x={720} y={-90} position="absolute" bg="#F2A65A" opacity={0.6} blur={160} />
    <Ellipse name="Cahaya 3" w={520} h={300} x={420} y={160} position="absolute" bg="#E9D3B8" opacity={0.9} blur={140} />
    <Frame name="Jendela app" w={880} x={200} y={32} position="absolute" flex="col" rounded={16} bg="#FBFBF9" shadow="0 24 64 #3A160033" overflow="hidden">
      <Frame name="Bilah" w="fill" h={52} flex="row" items="center" justify="between" px={24}>
        <Frame flex="row" items="center" gap={12}>
          <Text font="Red Hat Display" weight="medium" size={17} color="#1C1D1F">Bench Press</Text>
          <Text font="Red Hat Text" size={14} color="#5C5E62">Target 3 set, 6 sampai 8 repetisi</Text>
        </Frame>
        <Frame h={26} px={10} flex="row" items="center" rounded={999} bg="#EEEEEB"><Text font="Red Hat Text" size={12} weight="medium" color="#5C5E62">Data contoh</Text></Frame>
      </Frame>
      <Frame w="fill" h={1} bg="#E1E1DD" />
      <Frame name="Isi" w="fill" flex="row" gap={40} p={24}>
        <Frame name="Set hari ini" w="fill" flex="col" gap={10}>
          <Text font="Red Hat Text" size={13} weight="medium" color="#5C5E62">Set hari ini</Text>
        <Frame name="Set 1" w="fill" flex="row" items="center" gap={14}>
          <Text w={20} font="Red Hat Display" weight="medium" size={16} color="#1C1D1F">1</Text>
          <Frame w={112} h={40} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#D3D3CF" strokeWidth={1}><Text font="Red Hat Text" size={16} weight="medium" color="#1C1D1F">60</Text><Text font="Red Hat Text" size={13} color="#5C5E62">kg</Text></Frame>
          <Frame w={88} h={40} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#D3D3CF" strokeWidth={1}><Text font="Red Hat Text" size={16} weight="medium" color="#1C1D1F">8</Text><Text font="Red Hat Text" size={13} color="#5C5E62">rep</Text></Frame>
          <Icon name="lucide:circle-check" size={18} color="#2F7D4F" />
        </Frame>
        <Frame name="Set 2" w="fill" flex="row" items="center" gap={14}>
          <Text w={20} font="Red Hat Display" weight="medium" size={16} color="#1C1D1F">2</Text>
          <Frame w={112} h={40} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#D3D3CF" strokeWidth={1}><Text font="Red Hat Text" size={16} weight="medium" color="#1C1D1F">60</Text><Text font="Red Hat Text" size={13} color="#5C5E62">kg</Text></Frame>
          <Frame w={88} h={40} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#D3D3CF" strokeWidth={1}><Text font="Red Hat Text" size={16} weight="medium" color="#1C1D1F">8</Text><Text font="Red Hat Text" size={13} color="#5C5E62">rep</Text></Frame>
          <Icon name="lucide:circle-check" size={18} color="#2F7D4F" />
        </Frame>
        <Frame name="Set 3" w="fill" flex="row" items="center" gap={14}>
          <Text w={20} font="Red Hat Display" weight="medium" size={16} color="#1C1D1F">3</Text>
          <Frame w={112} h={40} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#D3D3CF" strokeWidth={1}><Text font="Red Hat Text" size={16} weight="medium" color="#1C1D1F">60</Text><Text font="Red Hat Text" size={13} color="#5C5E62">kg</Text></Frame>
          <Frame w={88} h={40} flex="row" items="center" justify="between" px={12} rounded={8} bg="#FFFFFF" stroke="#D3D3CF" strokeWidth={1}><Text font="Red Hat Text" size={16} weight="medium" color="#1C1D1F">8</Text><Text font="Red Hat Text" size={13} color="#5C5E62">rep</Text></Frame>
          <Icon name="lucide:circle-check" size={18} color="#2F7D4F" />
        </Frame>
        </Frame>
        <Frame name="Hasil" w={360} flex="col" gap={6}>
          <Text font="Red Hat Text" size={13} weight="medium" color="#5C5E62">Sesi berikutnya</Text>
          <Frame name="Angka" flex="row" items="end" gap={8}>
            <Text name="Beban berikutnya" font="Red Hat Display" weight="medium" size={76} lineHeight={76} letterSpacing={-2.5} color="#1C1D1F">62,5</Text>
            <Text font="Red Hat Display" weight="medium" size={28} lineHeight={44} color="#1C1D1F">kg</Text>
          </Frame>
          <Frame flex="row" items="center" gap={6}>
            <Icon name="lucide:trending-up" size={16} color="#B5461A" />
            <Text font="Red Hat Text" size={14} weight="medium" color="#B5461A">Naik 2,5 kg dari sesi lalu</Text>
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
    <Frame name="Pudar" w={1280} h={90} x={0} y={314} position="absolute" bg="linear-gradient(180deg, #EEEEEB00 0%, #EEEEEB 100%)" />
  </Frame>
</Frame>