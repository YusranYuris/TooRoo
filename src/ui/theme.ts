export const theme = {
  color: {
    bg: '#0A122A',          // latar (Figma)
    surface: '#131A33',     // kartu (Figma)
    surfaceAlt: '#212942',  // tombol sekunder, track progress, opsi (Figma)
    tabBar: '#121932',
    border: '#252E4A',
    text: '#E8EAF4',        // putih kebiruan lembut, bukan putih murni
    textMuted: '#9AA3BF',
    accent: '#F59E0B',      // tombol utama, opsi terpilih, progress (Figma)
    accentSoft: '#FFC174',  // angka target, teks highlight, tombol utama di onboarding (Figma)
    accentText: '#2A1A05',  // teks di atas tombol amber
    chipWarm: '#413730',    // latar chip hangat (mis. "Mode Malam")
    neutralBar: '#3A4363',  // segmen/bar "belum tercapai" (bukan merah)
  },
  font: { family: 'Outfit', display: 44, title: 28, heading: 20, body: 16, small: 13 },
  radius: { card: 20, button: 16, chip: 999, sheet: 28 },
  space: (n: number) => n * 4,
  tapTarget: 52,
  motion: { quick: 300, slow: 450, fade: 600, confirm: 1800 },
};
