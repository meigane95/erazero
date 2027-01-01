// Mục Manhua. Thêm chương: nén trang thành webp vào images/manhua, khai ở đây rồi tăng ?v= trong index.html.
// bia: ảnh bìa ở danh sách; trang: [tên file, rộng, cao] theo thứ tự đọc (kích thước để giữ chỗ khi ảnh chưa tải xong).
const MANHUA = (() => {
  const dai = (c, n, khac = {}) => [[`${c}-00`, 1416, 1863], ...Array.from({length: n}, (_, k) => [`${c}-${String(k + 1).padStart(2, '0')}`, 1192, khac[k + 1] || 4414])];
  return {
    ten: 'Biển Hẹn Ước', phu: 'Series về Jyahnar',
    muc: [
      {ma: 'c1', ten: 'Chương I: Điềm báo', bia: 'bia-1', trang: dai('c1', 22, {14: 4617, 21: 4187})},
      {ma: 'c2', ten: 'Chương II: Lời thề', bia: 'bia-2', trang: dai('c2', 17, {17: 4725})},
      {ma: 'nien-bieu', ten: 'Niên biểu các sự kiện trọng đại', bia: 'nien-bieu', trang: [['nien-bieu', 1150, 1386]]}
    ]
  };
})();
