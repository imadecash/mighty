<Frame name="Mighty / 3 Cara hitung" w={1440} h={900} flex="col" items="center" pt={96} gap={64} bg="linear-gradient(160deg, #0C2119 0%, #141517 55%)">
  <Frame name="Kepala section" w={1280} flex="col" gap={12}>
    <Text name="H2" w={760} font="Red Hat Display" weight="medium" size={48} lineHeight={52} letterSpacing={-1.5} color="#EEEEEB">Satu aturan double progression, tiga kemungkinan hasil</Text>
    <Text w={640} font="Red Hat Text" size={18} lineHeight={28} color="#A3A4A3">Mighty membandingkan repetisi hari ini dengan rentang target latihanmu, lalu memilih satu dari tiga jalur.</Text>
  </Frame>
  <Frame name="Diagram" w={1280} h={412} flex="row" items="center">
    <Frame name="Masukan" w={300} flex="col" gap={10} p={24} rounded={16} bg="#1C1D1F" stroke="#2E2F32" strokeWidth={1}>
      <Frame w={40} h={40} flex="row" items="center" justify="center" rounded={10} bg="#26272A"><Icon name="lucide:notebook-pen" size={20} color="#EEEEEB" /></Frame>
      <Text font="Red Hat Display" weight="medium" size={22} color="#EEEEEB">Set hari ini</Text>
      <Text w="fill" font="Red Hat Text" size={15} lineHeight={22} color="#A3A4A3">Bench Press 60 kg dengan 8, 8, 8 repetisi</Text>
    </Frame>
    <Frame name="Garis 1" w={72} h={2} bg="#19C48A"><Ellipse w={8} h={8} position="absolute" x={30} y={-3} bg="#19C48A" /></Frame>
    <Frame name="Aturan" w={300} flex="col" gap={10} p={24} rounded={16} bg="#0A3D2C" stroke="#0A7F57" strokeWidth={1}>
      <Frame w={40} h={40} flex="row" items="center" justify="center" rounded={10} bg="#0A7F57"><Icon name="lucide:scale" size={20} color="#FFFFFF" /></Frame>
      <Text font="Red Hat Display" weight="medium" size={22} color="#EEEEEB">Cek rentang 6 sampai 8</Text>
      <Text w="fill" font="Red Hat Text" size={15} lineHeight={22} color="#C9D6CF">Semua set di batas atas? Ada yang di bawah batas bawah dua sesi berturut-turut?</Text>
    </Frame>
    <Frame name="Cabang" w={96} h={412}>
      <Frame w={48} h={2} position="absolute" x={0} y={205} bg="#19C48A" />
      <Frame w={2} h={288} position="absolute" x={47} y={62} bg="#2E2F32" />
      <Frame w={2} h={144} position="absolute" x={47} y={62} bg="#19C48A" />
      <Frame w={49} h={2} position="absolute" x={47} y={62} bg="#19C48A" />
      <Frame w={49} h={2} position="absolute" x={47} y={205} bg="#2E2F32" />
      <Frame w={49} h={2} position="absolute" x={47} y={348} bg="#2E2F32" />
      <Ellipse w={8} h={8} position="absolute" x={66} y={59} bg="#19C48A" />
    </Frame>
    <Frame name="Jalur" w="fill" flex="col" gap={20} items="end">
      <Frame name="Jalur Naik" w={400} h={124} flex="col" gap={6} p={22} rounded={16} bg="#10261D" stroke="#19C48A" strokeWidth={1.5}>
          <Frame w="fill" flex="row" items="center" justify="between">
            <Text font="Red Hat Display" weight="medium" size={26} lineHeight={30} color="#19C48A">Naik</Text>
            <Frame h={24} px={10} flex="row" items="center" rounded={999} bg="#0A3D2C"><Text font="Red Hat Text" size={12} weight="semibold" color="#19C48A">Hasil contoh hari ini</Text></Frame>
          </Frame>
          <Text w="fill" font="Red Hat Text" size={15} lineHeight={22} color="#EEEEEB">Semua set mencapai batas atas: tambah 2,5 kg untuk tubuh atas, 5 kg untuk tubuh bawah.</Text>
          <Text w="fill" font="Red Hat Text" size={13} lineHeight={20} color="#A3A4A3">60 kg dengan 8, 8, 8 jadi 62,5 kg</Text>
        </Frame>
      <Frame name="Jalur Tetap" w={400} h={124} flex="col" gap={6} p={22} rounded={16} bg="#1C1D1F" stroke="#2E2F32" strokeWidth={1}>
          <Frame w="fill" flex="row" items="center" justify="between">
            <Text font="Red Hat Display" weight="medium" size={26} lineHeight={30} color="#EEEEEB">Tetap</Text>
            
          </Frame>
          <Text w="fill" font="Red Hat Text" size={15} lineHeight={22} color="#EEEEEB">Belum semua set mencapai batas atas: beban sama, kejar satu repetisi lagi.</Text>
          <Text w="fill" font="Red Hat Text" size={13} lineHeight={20} color="#A3A4A3">60 kg dengan 8, 8, 7 tetap 60 kg</Text>
        </Frame>
      <Frame name="Jalur Turun" w={400} h={124} flex="col" gap={6} p={22} rounded={16} bg="#1C1D1F" stroke="#2E2F32" strokeWidth={1}>
          <Frame w="fill" flex="row" items="center" justify="between">
            <Text font="Red Hat Display" weight="medium" size={26} lineHeight={30} color="#EEEEEB">Turun</Text>
            
          </Frame>
          <Text w="fill" font="Red Hat Text" size={15} lineHeight={22} color="#EEEEEB">Dua sesi berturut-turut di bawah batas bawah: kurangi 10% supaya pulih.</Text>
          <Text w="fill" font="Red Hat Text" size={13} lineHeight={20} color="#A3A4A3">60 kg dengan 5, 5, 4 dua kali jadi 54 kg</Text>
        </Frame>
    </Frame>
  </Frame>
</Frame>