// NỀN: mỗi địa điểm một dòng. Chép ảnh vào images/nen/ rồi thêm  anh: "images/nen/ten-anh.jpg"
// Ví dụ:  "hanh-lang": {ten: "Hành lang", mau: "...", anh: "images/nen/hanh-lang.jpg"},
// Ảnh nên có tỷ lệ 2:1 (2160x1080). Chưa có "anh" thì trang dùng màu tạm trong "mau".
const NEN = {
"den": {ten: "Màn hình đen", mau: "#000"},
"trang": {ten: "Chớp trắng", mau: "#fff"},
"phong-thi-nghiem": {ten: "Phòng thí nghiệm / phòng huấn luyện", mau: "linear-gradient(#59626c,#2a3038)"},
"hanh-lang": {ten: "Hành lang Siêu Điện Xã", mau: "linear-gradient(#4b80ad,#17324d)"},
"phong-ngu-dem": {ten: "Phòng Kiana, ban đêm", mau: "linear-gradient(#7a5343,#2b2130)"},
"phong-ngu-ngay": {ten: "Phòng Kiana, ban ngày", mau: "linear-gradient(#93b9c9,#7c6a68)"},
"toan-canh-ngay": {ten: "Trụ sở Siêu Điện Xã nhìn từ xa, ban ngày", mau: "linear-gradient(#2c6fb5,#9cc3dd)"},
"van-phong": {ten: "Văn phòng xã trưởng", mau: "linear-gradient(#17617a,#0a2538)"},
"can-cu": {ten: "Căn cứ ở vùng nhiệm vụ", mau: "linear-gradient(#7294b8,#4d4a52)"},
"vung-honkai": {ten: "Vùng Honkai / hoang dã", mau: "linear-gradient(#56605d,#3a2a2c)"},
"hoi-truong": {ten: "Phòng họp Nhân Hợp Liên", mau: "linear-gradient(#26306a,#0e1026)"},
"thanh-pho-dem": {ten: "Thành phố Trường Không, ban đêm", mau: "linear-gradient(#0b1f5a,#1c4f94)"},
"ha-tang-dem": {ten: "Hạ tầng thành phố, ban đêm", mau: "linear-gradient(#0c1420,#17324a)"},
"hem-neon": {ten: "Hẻm neon / chợ đen", mau: "linear-gradient(#36204f,#0e1d2d)"},
"bai-dap-dem": {ten: "Bãi đáp, ban đêm", mau: "linear-gradient(#0a1c63,#24407e)"},
"ha-tang-ngay": {ten: "Hạ tầng thành phố, ban ngày", mau: "linear-gradient(#5e3a38,#2b3644)"},
"tiem-tinh-bao": {ten: "Chỗ của người bán tin", mau: "linear-gradient(#1f2a63,#3a2338)"},
"phe-tich": {ten: "Phế tích thành phố cũ", mau: "linear-gradient(#3f8d93,#22453f)"},
"nha-may": {ten: "Nhà máy bỏ hoang", mau: "linear-gradient(#66788a,#23291f)"},
// Tranh CG chụp từ video
"cg1": {ten: "CG: Kiana trên cao", anh: "images/cg/cg1.jpg"},
"cg2": {ten: "CG: Kiểm tra sức khỏe", anh: "images/cg/cg2.jpg"},
"cg3": {ten: "CG: Dạo phố", anh: "images/cg/cg3.jpg"},
"cg4": {ten: "CG: Vụ bắt cóc trên cầu", anh: "images/cg/cg4.jpg"},
"cg5": {ten: "CG: Mei nhìn tòa nhà cháy", anh: "images/cg/cg5.jpg"},
"cg6": {ten: "CG: Lời tuyên ngôn", anh: "images/cg/cg6.jpg"},
"cg7": {ten: "CG: Kevin và Mei", anh: "images/cg/cg7.jpg"},
"cg8": {ten: "CG: Mei trước màn hình", anh: "images/cg/cg8.jpg"}
};
