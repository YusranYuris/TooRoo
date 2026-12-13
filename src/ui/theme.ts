export const theme = {
  color: {
    bg: '#0A122A',          // latar (Figma)
    surface: '#131A33',     // kartu (Figma)
    surfaceAlt: '#212942',  // tombol sekunder, track progress, opsi (Figma)
    tabBar: '#121932',
    border: '#252E4A',
    text: '#DEE3FB',        // putih kebiruan lembut, bukan putih murni
    textMuted: '#A3ABC8',
    accent: '#F59E0B',      // tombol utama, opsi terpilih, progress (Figma)
    accentSoft: '#FFC174',  // angka target, teks highlight, tombol utama di onboarding (Figma)
    accentText: '#472A00',  // teks di atas tombol amber
    chipWarm: '#413730',    // latar chip hangat (mis. "Mode Malam")
    neutralBar: '#3A4363',  // segmen/bar "belum tercapai" (bukan merah)
  },
  font: {
    family: 'Outfit', medium: 'Outfit-Medium', semibold: 'Outfit-SemiBold',
    display: 48, title: 28, headline: 22, heading: 18, body: 15, small: 12,
  },
  radius: { card: 16, button: 14, chip: 999, sheet: 28 },
  space: (n: number) => n * 4,
  tapTarget: 52,
  motion: { quick: 300, slow: 450, fade: 600, confirm: 1800 },
};
