// NỀN: mỗi địa điểm một dòng. Muốn đổi ảnh: chép ảnh vào images/nen/ rồi sửa "anh". Ảnh 16:9 bị cắt bớt trên dưới vì khung truyện là 2:1.
// "mau" là màu hiện tạm trong lúc ảnh đang tải.
const NEN = {
"den": {ten: "Màn hình đen", mau: "#000"},
"trang": {ten: "Chớp trắng", mau: "#fff"},
"phong-thi-nghiem": {ten: "Phòng thí nghiệm / phòng huấn luyện", mau: "linear-gradient(#59626c,#2a3038)", anh: "images/nen/phong-thi-nghiem.webp"},
"hanh-lang": {ten: "Hành lang ME Corp", mau: "linear-gradient(#4b80ad,#17324d)", anh: "images/nen/hanh-lang.webp"},
"phong-ngu-dem": {ten: "Phòng Kiana, ban đêm", mau: "linear-gradient(#7a5343,#2b2130)", anh: "images/nen/phong-ngu-dem.webp"},
"phong-ngu-ngay": {ten: "Phòng Kiana, ban ngày", mau: "linear-gradient(#93b9c9,#7c6a68)", anh: "images/nen/phong-ngu-ngay.webp"},
"toan-canh-ngay": {ten: "Trụ sở ME Corp nhìn từ xa, ban ngày", mau: "linear-gradient(#2c6fb5,#9cc3dd)", anh: "images/nen/toan-canh-ngay.webp"},
"van-phong": {ten: "Văn phòng chủ tịch", mau: "linear-gradient(#17617a,#0a2538)", anh: "images/nen/van-phong.webp"},
"can-cu": {ten: "Căn cứ ở vùng nhiệm vụ", mau: "linear-gradient(#7294b8,#4d4a52)", anh: "images/nen/can-cu.webp"},
"vung-honkai": {ten: "Vùng Honkai / hoang dã", mau: "linear-gradient(#56605d,#3a2a2c)", anh: "images/nen/vung-honkai.webp"},
"hoi-truong": {ten: "Phòng họp Liên Hợp Nhân", mau: "linear-gradient(#26306a,#0e1026)", anh: "images/nen/hoi-truong.webp"},
"hoi-truong-canh-bao": {ten: "Phòng họp Liên Hợp Nhân, màn hình cảnh báo", mau: "linear-gradient(#26306a,#0e1026)", anh: "images/nen/hoi-truong-canh-bao.webp"},
"thanh-pho-dem": {ten: "Thành phố Trường Không, ban đêm", mau: "linear-gradient(#0b1f5a,#1c4f94)", anh: "images/nen/thanh-pho-dem.webp"},
"ha-tang-dem": {ten: "Tầng Dưới thành phố, ban đêm", mau: "linear-gradient(#0c1420,#17324a)", anh: "images/nen/ha-tang-dem.webp"},
"hem-neon": {ten: "Hẻm neon / chợ đen", mau: "linear-gradient(#36204f,#0e1d2d)", anh: "images/nen/hem-neon.webp"},
"bai-dap-dem": {ten: "Bãi đáp, ban đêm", mau: "linear-gradient(#0a1c63,#24407e)", anh: "images/nen/bai-dap-dem.webp"},
"ha-tang-ngay": {ten: "Tầng Dưới thành phố, ban ngày", mau: "linear-gradient(#5e3a38,#2b3644)", anh: "images/nen/ha-tang-ngay.webp"},
"tiem-tinh-bao": {ten: "Chỗ của người bán tin", mau: "linear-gradient(#1f2a63,#3a2338)", anh: "images/nen/tiem-tinh-bao.webp"},
"phe-tich": {ten: "Phế tích thành phố cũ", mau: "linear-gradient(#3f8d93,#22453f)", anh: "images/nen/phe-tich.webp"},
"nha-may": {ten: "Nhà máy bỏ hoang", mau: "linear-gradient(#66788a,#23291f)", anh: "images/nen/nha-may.webp"},
// Tranh CG
"cg1": {ten: "CG: Kiana trên cao", anh: "images/cg/cg1.webp"},
"cg2": {ten: "CG: Kiểm tra sức khỏe", anh: "images/cg/cg2.webp"},
"cg3": {ten: "CG: Dạo phố", anh: "images/cg/cg3.webp"},
"cg4": {ten: "CG: Vụ bắt cóc trên cầu", anh: "images/cg/cg4.webp"},
"cg5": {ten: "CG: MEI nhìn tòa nhà cháy", anh: "images/cg/cg5.webp"},
"cg6": {ten: "CG: Lời tuyên ngôn", anh: "images/cg/cg6.webp"},
"cg7": {ten: "CG: Kevin và MEI", anh: "images/cg/cg7.webp"},
"cg8": {ten: "CG: MEI trước màn hình", anh: "images/cg/cg8.webp"}
};
