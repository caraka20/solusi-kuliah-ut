export type TutonSession = {
  number: number;
  kind: "diskusi" | "tugas";
  label: string;
};

export const tutonSessions: readonly TutonSession[] = [
  { number: 1, kind: "diskusi", label: "Diskusi 1" },
  { number: 2, kind: "diskusi", label: "Diskusi 2" },
  { number: 3, kind: "tugas", label: "Tugas 1" },
  { number: 4, kind: "diskusi", label: "Diskusi 4" },
  { number: 5, kind: "tugas", label: "Tugas 2" },
  { number: 6, kind: "diskusi", label: "Diskusi 6" },
  { number: 7, kind: "tugas", label: "Tugas 3" },
  { number: 8, kind: "diskusi", label: "Diskusi 8" },
];
