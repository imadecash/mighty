<Frame name="Mighty / 4 Penutup" w={1440} h={900} flex="col" items="center" bg="#141517" overflow="hidden">
  <Ellipse name="Halo" w={900} h={420} position="absolute" x={270} y={150} bg="#0A7F57" opacity={0.45} />
  <Frame name="Ajakan" w={1280} h="fill" flex="col" items="center" justify="center" gap={20}>
    <Text name="H2" w={820} align="center" font="Red Hat Display" weight="medium" size={64} lineHeight={68} letterSpacing={-2} color="#EEEEEB">Sesi berikutnya dimulai dari catatan hari ini</Text>
    <Text w={560} align="center" font="Red Hat Text" size={18} lineHeight={28} color="#A3A4A3">Tanpa akun dan tanpa unduhan. Data tersimpan di browser yang kamu pakai.</Text>
    <Frame h={8} w={10} />
    <Frame h={48} px={28} flex="row" items="center" rounded={999} bg="#0A7F57"><Text font="Red Hat Text" size={16} weight="medium" color="#FFFFFF">Hitung beban saya</Text></Frame>
  </Frame>
  <Frame name="Footer" w={1280} flex="col" gap={28} pb={48}>
    <Frame w="fill" h={1} bg="#2E2F32" />
    <Frame w="fill" flex="row" justify="between" items="start">
      <Frame flex="col" gap={8} w={420}>
        <Text font="Red Hat Display" weight="semibold" size={22} color="#EEEEEB">Mighty</Text>
        <Text w="fill" font="Red Hat Text" size={14} lineHeight={22} color="#A3A4A3">Aplikasi web PHP untuk tugas mata kuliah IPPL, semester 5.</Text>
      </Frame>
      <Frame flex="row" gap={64}>
        <Frame flex="col" gap={12}>
          <Text font="Red Hat Text" size={13} weight="semibold" color="#A3A4A3">Aplikasi</Text>
          <Text font="Red Hat Text" size={15} color="#EEEEEB">Coba aplikasi</Text>
          <Text font="Red Hat Text" size={15} color="#EEEEEB">Cara hitung</Text>
        </Frame>
        <Frame flex="col" gap={12}>
          <Text font="Red Hat Text" size={13} weight="semibold" color="#A3A4A3">Proyek</Text>
          <Frame flex="row" items="center" gap={8}><Icon name="simple-icons:github" size={16} color="#EEEEEB" /><Text font="Red Hat Text" size={15} color="#EEEEEB">Kode di GitHub</Text></Frame>
          <Text font="Red Hat Text" size={15} color="#EEEEEB">Riwayat sesi chat</Text>
        </Frame>
      </Frame>
    </Frame>
    <Text font="Red Hat Text" size={13} color="#A3A4A3">Font Red Hat oleh Red Hat, lisensi SIL Open Font License. Ikon Lucide, lisensi ISC.</Text>
  </Frame>
</Frame>