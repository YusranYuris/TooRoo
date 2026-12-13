// Adaptasi Bahasa Indonesia dari Kroese et al. (2014), CC BY.
export const BPS_ITEMS = [
  { id: 1, original: "I go to bed later than I had intended.", text: "Saya tidur lebih larut dari yang saya niatkan.", reverse: false },
  { id: 2, original: "I go to bed early if I have to get up early in the morning.", text: "Saya tidur lebih awal jika besok harus bangun pagi.", reverse: true },
  { id: 3, original: "If it is time to turn off the lights at night I do it immediately.", text: "Saat sudah waktunya mematikan lampu, saya langsung melakukannya.", reverse: true },
  { id: 4, original: "Often I am still doing other things when it is time to go to bed.", text: "Sering kali saya masih melakukan hal lain saat sudah waktunya tidur.", reverse: false },
  { id: 5, original: "I easily get distracted by things when I actually would like to go to bed.", text: "Saya mudah teralihkan oleh hal lain padahal sebenarnya ingin tidur.", reverse: false },
  { id: 6, original: "I do not go to bed on time.", text: "Saya tidak tidur tepat waktu.", reverse: false },
  { id: 7, original: "I have a regular bedtime which I keep to.", text: "Saya punya jam tidur yang teratur dan saya menepatinya.", reverse: true },
  { id: 8, original: "I want to go to bed on time but I just don't.", text: "Saya ingin tidur tepat waktu, tetapi akhirnya tidak juga.", reverse: false },
  { id: 9, original: "I can easily stop with my activities when it is time to go to bed.", text: "Saya bisa dengan mudah menghentikan aktivitas saat sudah waktunya tidur.", reverse: true },
] as const;

export const BPS_OPTIONS = {
  1: "Hampir tidak pernah",
  2: "Jarang",
  3: "Kadang-kadang",
  4: "Sering",
  5: "Hampir selalu",
} as const;

export const BPS_INTERPRETATIONS = {
  low: "Kamu jarang menunda tidur. TooRoo bantu menjaga ritmemu.",
  mid: "Kadang kamu menunda tidur. Kita mulai dari langkah kecil.",
  high: "Kamu cukup sering menunda tidur, dan itu umum di kalangan mahasiswa. Kita mulai pelan-pelan.",
} as const;
