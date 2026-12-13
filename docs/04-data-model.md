# 04 — Model Data

Semua data disimpan lokal dalam satu store zustand dengan middleware `persist` ke AsyncStorage (key: `tooroo-store-v1`). Tidak ada backend. Tambahkan `version` di persist config supaya migrasi mudah jika skema berubah.

```ts
// src/domain/types.ts

export type NightDate = string;      // "YYYY-MM-DD", tanggal malam dimulai (18:00)
export type NightMin = number;       // menit sejak 18:00 pada NightDate (0–1079). Lebih kecil = lebih awal
export type MinOfDay = number;       // menit sejak 00:00 (0–1439)
export type ISO = string;            // ISO timestamp

export type TriggerControl = 'controllable' | 'hard' | 'unclassified';

export interface Profile {
  onboardedAt: ISO | null;
  bpsAnswers: (1 | 2 | 3 | 4 | 5 | null)[];   // panjang 9
  bpsScore: number | null;                     // rata-rata 1.0–5.0 setelah reverse scoring
  bpsSkipped: boolean;
  baselineBedtimeMin: NightMin;
  wakeMinOfDay: MinOfDay;
  wakeIsEarliestOfWeek: boolean;               // true jika lewat tautan "berubah-ubah"
  finalTargetMin: NightMin;
  retreatCapMin: NightMin;                     // max(baseline, final)
}

export interface Settings {
  notificationsEnabled: boolean;
  nudgeEnabled: boolean;
}

export interface Deferral { at: ISO; minutes: 15 | 30; source: 'reminder' | 'nudge' | 'home'; }

export interface ScheduledNotif {
  id: string;                                  // id dari expo-notifications
  kind: 'reminder' | 'nudge' | 'morning';
  fireAt: ISO;
  messageId?: string;                          // untuk nudge
}

export interface Night {
  nightDate: NightDate;
  targetMin: NightMin;                         // target yang berlaku malam itu (dibekukan)
  status: 'pending' | 'confirmed' | 'provisional' | 'skipped';
  reminderResponse: 'ready' | 'snoozed' | 'none' | null;
  readyAt: ISO | null;
  deferrals: Deferral[];
  scheduled: ScheduledNotif[];
  nudgeMessageIds: string[];                   // pesan nudge yang dipakai malam ini
  lastAppBackgroundAt: ISO | null;
  guessMin: NightMin | null;
  actualMin: NightMin | null;
  hit: boolean | null;                         // hanya untuk confirmed
  triggerId: string | null;
  triggerNote: string | null;                  // hanya untuk "Lainnya"
  triggerSkipped: boolean;
}

export type Band = 'low' | 'mid' | 'high';

export type Proposal =
  | { kind: 'advance' | 'retreat'; from: NightMin; to: NightMin }
  | { kind: 'hold'; from: NightMin; reason: 'hard_triggers' | 'at_baseline' | 'mid_band' | 'at_goal' }
  | { kind: 'diagnostic'; from: NightMin };

export interface Week {
  index: number;                               // mulai 1
  startNightDate: NightDate;
  nightDates: NightDate[];                     // 7 + perpanjangan
  targetMin: NightMin;                         // target yang berlaku minggu ini
  state: 'running' | 'ready' | 'reflected' | 'paused';
  closedAt: ISO | null;
  validCount: number | null;
  hitCount: number | null;
  band: Band | null;
  hardShare: number | null;
  finding: {
    firstTriggerId: string | null;
    secondTriggerId: string | null;
    confirmedTriggerId: string | null;         // null = ditolak / tidak ada
    rejected: string[];
  } | null;
  intention: { id: string; triggerId: string | null } | null;   // id 'unknown' untuk "Belum tahu"
  proposal: Proposal | null;
  decision: 'accepted' | 'rejected' | 'acknowledged' | 'expired' | null;
  diagnosticAnswerId: string | null;
}

export interface GoalState {
  currentTargetMin: NightMin;
  history: { at: ISO; from: NightMin; to: NightMin; kind: Proposal['kind'] }[];
  consecutiveLowWeeks: number;
}

export interface DemoState { clockOffsetMs: number; }

export interface AppState {
  profile: Profile | null;
  settings: Settings;
  goal: GoalState | null;
  nights: Record<NightDate, Night>;
  weeks: Week[];                               // urut, minggu terakhir = berjalan
  demo: DemoState;
}
```

## Aturan konsistensi

- `Night.targetMin` dibekukan saat record malam dibuat, sehingga perubahan target tidak mengubah riwayat.
- Record `Night` dibuat secara lazy, untuk malam ini saat aplikasi dibuka setelah 12:00 atau saat penjadwalan notifikasi.
- `Week.targetMin` = `goal.currentTargetMin` saat minggu dimulai. Target baru dari usulan yang disetujui baru masuk ke `goal.currentTargetMin` saat minggu berikutnya dibuat.
- Semua turunan (rate, band, hardShare, temuan, usulan) dihitung oleh fungsi murni di `src/domain/` dari `nights` + `weeks`, lalu disimpan ke `Week` saat minggu ditutup.
- "Hapus semua data" = reset store ke nilai awal + batalkan semua notifikasi terjadwal.

## Fungsi domain yang diharapkan (`src/domain/`)

| File | Fungsi |
|---|---|
| `clock.ts` | `now(): Date` (menghormati `demo.clockOffsetMs`) |
| `time.ts` | `toNight(date) → {nightDate, nightMin}`, `fromNight(nightDate, nightMin) → Date`, `formatNightMin(n) → "HH.mm"`, `finalTarget(wake, ideal)` |
| `onboarding.ts` | `scoreBps(answers)`, `validateBaseline(bed, wake)`, `firstTarget(baseline, final, variant)` |
| `nights.ts` | `guessBedtime(night)`, `isHit(night)`, `promoteProvisional(nights, now)` |
| `nudge.ts` | `pickNudgeMessage(nights, tonight, messages, rng)`, `canSendAnotherNudge(night, now)` |
| `weekly.ts` | `weekReadiness(week, nights, now)`, `computeBand(hits, valid)`, `hardShare(nights)`, `findTriggers(nights)` |
| `adaptation.ts` | `proposeNextTarget(input)` (02 §7.4), `applyDecision(...)` |
| `progress.ts` | `progressReflection(prevWeek, currWeek, nights, profile)` |

Semua fungsi menerima `now` dan `rng` sebagai parameter (jangan panggil `Date.now()` atau `Math.random()` di dalamnya) supaya bisa diuji dengan tabel di 02 §8.
