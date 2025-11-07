export const users = [
  { id: 1, name: "Ana Kovač", email: "ana@example.com" },
  { id: 2, name: "Marko Horvat", email: "marko@example.com" },
  { id: 3, name: "Iva Babić", email: "iva@example.com" },
  { id: 4, name: "Petar Novak", email: "petar@example.com" },
  { id: 5, name: "Lana Matić", email: "lana@example.com" }
];

export const tickets = [
  { id: 1, userId: 1, numbers: [5, 12, 19, 27, 33, 40, 45], date: "2025-11-01" },
  { id: 2, userId: 2, numbers: [1, 3, 5, 7, 9, 11, 13], date: "2025-11-02" },
  { id: 3, userId: 3, numbers: [2, 4, 6, 8, 10, 12, 14], date: "2025-10-20" },
  { id: 4, userId: 1, numbers: [10, 20, 30, 33, 34, 35, 36], date: "2025-10-05" },
  { id: 5, userId: 4, numbers: [7, 14, 21, 28, 35, 42, 45], date: "2025-09-12" },
  { id: 6, userId: 5, numbers: [11, 22, 33, 34, 35, 40, 44], date: "2025-08-01" }
];

export const draws = [
  { id: 1, drawDate: "2025-11-03", winningNumbers: [3, 12, 19, 27, 33, 40, 45] },
  { id: 2, drawDate: "2025-10-25", winningNumbers: [1, 5, 9, 11, 13, 21, 30] }
];
