<Frame name="Mighty Mobile / 1 Hero" w={390} h={844} flex="col" items="center" bg="#141517" overflow="hidden">
  <Ellipse name="Cahaya atas" w={520} h={360} position="absolute" x={-65} y={-220} bg="#19C48A" opacity={0.3} />
  <Frame name="Nav" w="fill" h={64} flex="row" items="center" justify="between" px={24}>
    <Text name="Logo" font="Red Hat Display" weight="semibold" size={22} color="#EEEEEB">Mighty</Text>
    <Frame name="Tombol menu" w={44} h={44} flex="row" items="center" justify="center" rounded={22} stroke="#2E2F32" strokeWidth={1}><Icon name="lucide:menu" size={20} color="#EEEEEB" /></Frame>
  </Frame>
  <Frame name="Teks hero" w="fill" flex="col" items="center" px={24} pt={32} gap={14}>
    <Frame name="Pil" h={30} px={12} flex="row" items="center" gap={8} rounded={999} bg="#232427">
      <Frame w={7} h={7} rounded={4} bg="#19C48A" />
      <Text font="Red Hat Text" size={13} weight="medium" color="#EEEEEB">Tanpa daftar akun, data contoh terisi</Text>
    </Frame>
    <Text name="H1" w="fill" align="center" font="Red Hat Display" weight="medium" size={42} lineHeight={44} letterSpacing={-1.5} color="#EEEEEB">Catat set gym, tahu beban sesi depan</Text>
    <Text name="Lead" w="fill" align="center" font="Red Hat Text" size={17} lineHeight={26} color="#A3A4A3">Isi beban dan repetisi hari ini, lalu lihat beban sesi depan beserta piring yang perlu dipasang.</Text>
    <Frame name="Tombol" w="fill" flex="col" gap={10} pt={6}>
      <Frame w="fill" h={48} flex="row" items="center" justify="center" rounded={999} bg="#0A7F57"><Text font="Red Hat Text" size={16} weight="medium" color="#FFFFFF">Hitung beban saya</Text></Frame>
      <Frame w="fill" h={48} flex="row" items="center" justify="center" rounded={999} stroke="#5C5E62" strokeWidth={1}><Text font="Red Hat Text" size={16} weight="medium" color="#EEEEEB">Lihat cara hitung</Text></Frame>
    </Frame>
  </Frame>
  <Frame h={24} w={10} />
  <Frame name="Bingkai menyala" w={342} h="fill" roundedTL={20} roundedTR={20} overflow="hidden">
    <Frame name="Latar" w={342} h={400} position="absolute" x={0} y={0} overflow="hidden" bg="linear-gradient(180deg, #0C2119 0%, #141517 100%)" noise="mono">
      <Ellipse name="Cahaya 1" w={300} h={220} position="absolute" x={-90} y={30} bg="#0A7F57" opacity={0.75} />
      <Ellipse name="Cahaya 2" w={280} h={200} position="absolute" x={170} y={-60} bg="#19C48A" opacity={0.5} />
    </Frame>
    <Frame name="Jendela app" w={310} x={16} y={24} position="absolute" flex="col" rounded={14} bg="#FBFBF9" shadow="0 20 50 #00000066" overflow="hidden">
      <Frame w="fill" h={46} flex="row" items="center" justify="between" px={16}>
        <Text font="Red Hat Display" weight="medium" size={16} color="#1C1D1F">Bench Press</Text>
        <Frame h={24} px={9} flex="row" items="center" rounded={999} bg="#EEEEEB"><Text font="Red Hat Text" size={11} weight="medium" color="#5C5E62">Data contoh</Text></Frame>
      </Frame>
      <Frame w="fill" h={1} bg="#E1E1DD" />
      <Frame w="fill" flex="col" gap={4} p={16}>
        <Text font="Red Hat Text" size={12} weight="medium" color="#5C5E62">Sesi berikutnya</Text>
        <Frame flex="row" items="end" gap={6}><Text name="Beban berikutnya" font="Red Hat Display" weight="medium" size={60} lineHeight={60} letterSpacing={-2} color="#1C1D1F">62,5</Text><Text font="Red Hat Display" weight="medium" size={22} lineHeight={36} color="#1C1D1F">kg</Text></Frame>
        <Frame flex="row" items="center" gap={6}><Icon name="lucide:trending-up" size={14} color="#0A7F57" /><Text font="Red Hat Text" size={13} weight="semibold" color="#0A7F57">Naik 2,5 kg dari sesi lalu</Text></Frame>
        <Frame h={8} w={10} />
        <Frame name="Barbel" w="fill" h={56} flex="row" items="center">
      <Frame w={18} h={8} rounded={2} bg="#9AA1A8" /><Frame w={6} h={22} rounded={2} bg="#7D858C" /><Frame w={14} h={56} rounded={3} bg="#1F4FA8" /><Frame w={7} h={18} rounded={2} bg="#1C1D1F" />
      <Frame w="fill" h={5} bg="#9AA1A8" />
      <Frame w={7} h={18} rounded={2} bg="#1C1D1F" /><Frame w={14} h={56} rounded={3} bg="#1F4FA8" /><Frame w={6} h={22} rounded={2} bg="#7D858C" /><Frame w={18} h={8} rounded={2} bg="#9AA1A8" />
    </Frame>
      </Frame>
    </Frame>
    <Frame name="Pudar" w={342} h={60} position="absolute" x={0} y={272} bg="linear-gradient(180deg, #14151700 0%, #141517 100%)" />
  </Frame>
</Frame>