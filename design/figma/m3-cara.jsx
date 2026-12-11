<Frame name="Mighty Mobile / 3 Cara hitung" w={390} flex="col" px={24} pt={72} pb={72} gap={28} bg="linear-gradient(170deg, #0C2119 0%, #141517 45%)">
  <Frame w="fill" flex="col" gap={10}>
    <Text name="H2" w="fill" font="Red Hat Display" weight="medium" size={34} lineHeight={38} letterSpacing={-1} color="#EEEEEB">Satu aturan, tiga kemungkinan hasil</Text>
    <Text w="fill" font="Red Hat Text" size={16} lineHeight={24} color="#A3A4A3">Mighty membandingkan repetisi hari ini dengan rentang target latihanmu, lalu memilih satu dari tiga jalur.</Text>
  </Frame>
  <Frame name="Diagram" w="fill" flex="col">
    <Frame name="Masukan" w="fill" flex="row" items="center" gap={14} p={18} rounded={14} bg="#1C1D1F" stroke="#2E2F32" strokeWidth={1}>
      <Frame w={40} h={40} flex="row" items="center" justify="center" rounded={10} bg="#26272A"><Icon name="lucide:notebook-pen" size={20} color="#EEEEEB" /></Frame>
      <Frame w="fill" flex="col" gap={2}><Text font="Red Hat Display" weight="medium" size={19} color="#EEEEEB">Set hari ini</Text><Text w="fill" font="Red Hat Text" size={14} lineHeight={20} color="#A3A4A3">Bench Press 60 kg, 8, 8, 8 repetisi</Text></Frame>
    </Frame>
    <Frame w="fill" h={28} flex="row" pl={28}><Frame w={2} h="fill" bg="#19C48A" /></Frame>
    <Frame name="Aturan" w="fill" flex="row" items="center" gap={14} p={18} rounded={14} bg="#0A3D2C" stroke="#0A7F57" strokeWidth={1}>
      <Frame w={40} h={40} flex="row" items="center" justify="center" rounded={10} bg="#0A7F57"><Icon name="lucide:scale" size={20} color="#FFFFFF" /></Frame>
      <Frame w="fill" flex="col" gap={2}><Text font="Red Hat Display" weight="medium" size={19} color="#EEEEEB">Cek rentang 6 sampai 8</Text><Text w="fill" font="Red Hat Text" size={14} lineHeight={20} color="#C9D6CF">Semua set di batas atas? Dua sesi di bawah batas bawah?</Text></Frame>
    </Frame>
    <Frame w="fill" h={28} flex="row" pl={28}><Frame w={2} h="fill" bg="#19C48A" /></Frame>
    <Frame name="Jalur" w="fill" flex="col" gap={12}>
      <Frame name="Jalur Naik" w="fill" flex="col" gap={6} p={18} rounded={14} bg="#10261D" stroke="#19C48A" strokeWidth={1.5}>
        <Frame w="fill" flex="row" items="center" justify="between">
          <Text font="Red Hat Display" weight="medium" size={24} color="#19C48A">Naik</Text>
          <Frame h={24} px={9} flex="row" items="center" rounded={999} bg="#0A3D2C"><Text font="Red Hat Text" size={11} weight="semibold" color="#19C48A">Hasil contoh</Text></Frame>
        </Frame>
        <Text w="fill" font="Red Hat Text" size={15} lineHeight={22} color="#EEEEEB">Semua set mencapai batas atas: tambah 2,5 kg untuk tubuh atas, 5 kg untuk tubuh bawah.</Text>
        <Text w="fill" font="Red Hat Text" size={13} lineHeight={20} color="#A3A4A3">60 kg dengan 8, 8, 8 jadi 62,5 kg</Text>
      </Frame>
      <Frame name="Jalur Tetap" w="fill" flex="col" gap={6} p={18} rounded={14} bg="#1C1D1F" stroke="#2E2F32" strokeWidth={1}>
        <Frame w="fill" flex="row" items="center" justify="between">
          <Text font="Red Hat Display" weight="medium" size={24} color="#EEEEEB">Tetap</Text>
          
        </Frame>
        <Text w="fill" font="Red Hat Text" size={15} lineHeight={22} color="#EEEEEB">Belum semua set mencapai batas atas: beban sama, kejar satu repetisi lagi.</Text>
        <Text w="fill" font="Red Hat Text" size={13} lineHeight={20} color="#A3A4A3">60 kg dengan 8, 8, 7 tetap 60 kg</Text>
      </Frame>
      <Frame name="Jalur Turun" w="fill" flex="col" gap={6} p={18} rounded={14} bg="#1C1D1F" stroke="#2E2F32" strokeWidth={1}>
        <Frame w="fill" flex="row" items="center" justify="between">
          <Text font="Red Hat Display" weight="medium" size={24} color="#EEEEEB">Turun</Text>
          
        </Frame>
        <Text w="fill" font="Red Hat Text" size={15} lineHeight={22} color="#EEEEEB">Dua sesi berturut-turut di bawah batas bawah: kurangi 10% supaya pulih.</Text>
        <Text w="fill" font="Red Hat Text" size={13} lineHeight={20} color="#A3A4A3">60 kg dengan 5, 5, 4 dua kali jadi 54 kg</Text>
      </Frame>
    </Frame>
  </Frame>
</Frame>