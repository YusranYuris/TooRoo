let offsetMs = 0;
export const setClockOffset = (ms: number) => { offsetMs = ms; };
export const now = () => new Date(Date.now() + offsetMs);
// Notifikasi dijadwalkan OS memakai jam HP, bukan jam aplikasi.
export const toDeviceDate = (appDate: Date) => new Date(appDate.getTime() - offsetMs);
