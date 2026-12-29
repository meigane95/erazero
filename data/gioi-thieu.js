// Nội dung nút "Giới thiệu" và "Nhân vật". Sửa chữ ở đây rồi tăng ?v= trong index.html.
const GIOI_THIEU = [
["Cốt truyện", "Năm 2044, thảm họa Honkai đã phá hủy 87% đất liền trên Trái Đất. Nhân loại xóa bỏ ranh giới quốc gia, lập nên Nhân Hợp Liên và cầm cự suốt hai mươi năm nhờ vũ khí tối thượng Binh Thần của Siêu Điện Xã."],
["", "Tại thành phố Trường Không, một cô gái không tên được đưa đến Siêu Điện Xã làm vật thí nghiệm. Tiến sĩ Mei đặt tên cho cô là Kiana. Từ đó, Kiana bắt đầu tìm hiểu thế giới bên ngoài và đi tìm lý do để sống."],
["Tác phẩm", "Era ZERO (归零纪元) là phần truyện của Houkai Gakuen 2, do miHoYo phát triển."],
["Bản web này", "Bản fan làm, phi thương mại, đọc thẳng trên trình duyệt. Truyện có 29 chương; tên chương do người làm web đặt. Lời thoại hiện là tiếng Trung, chép lại từ video nên có thể còn sai sót. Nền của nhiều cảnh đang là màu tạm."],
["Cách đọc", "Bấm vào màn hình, phím cách, Enter hoặc mũi tên phải để sang câu tiếp theo. Truyện tự nhớ chỗ đang đọc, ngoài ra có 12 ô lưu. Bản lưu nằm trong trình duyệt của bạn."],
["Bản quyền", "Nhân vật, hình ảnh và cốt truyện © miHoYo."]
];
// ma: mã sprite trong truyen.js
const HO_SO = [
{ma: "kiana", ten: "Kiana", goc: "琪亚娜", vai: "Thành viên mới của đội Nữ Võ Thần", mota: "Cô gái không tên được đưa đến Siêu Điện Xã làm vật thí nghiệm, cơ thể thích ứng được với Honkai nồng độ cao. Mei đặt tên cho cô và cho cô thân phận thực tập sinh đến từ châu Âu. Kiana ngây thơ, tò mò với mọi thứ và luôn muốn bảo vệ người khác."},
{ma: "mei", ten: "Raiden Mei", goc: "雷电芽衣", vai: "Xã trưởng Siêu Điện Xã", mota: "Nhà khoa học thiên tài đứng sau kế hoạch Binh Thần. Cô điềm tĩnh, lạnh lùng, nói năng sắc bén và hiếm khi để lộ suy nghĩ thật của mình."},
{ma: "himeko", ten: "Murata Himeko", goc: "无量塔姬子", vai: "Đội trưởng đội Nữ Võ Thần", mota: "Huấn luyện viên của Kiana. Nghiêm khắc và nóng tính nhưng hết lòng vì đồng đội. Cô tin rằng thế giới đầy khiếm khuyết này vẫn có thể thay đổi."},
{ma: "kika", ten: "Kika", goc: "无色辉火", vai: "Thành viên đội Nữ Võ Thần", mota: "Tay súng bắn tỉa của đội. Cô độc miệng, hay cãi nhau với Himeko và không ưa người mới, nhưng cứ gặp Mei là ngoan ngoãn hẳn vì rất ngưỡng mộ tiến sĩ."},
{ma: "yssring", ten: "Yssring", goc: "伊瑟琳", vai: "Nhà nghiên cứu của Siêu Điện Xã", mota: "Cô gái trẻ mặc áo nghiên cứu, nhút nhát đến mức vừa va phải người khác đã xin lỗi liên hồi. Rất tự tin vào tài chạy trốn của mình."},
{ma: "otto", ten: "Otto", goc: "奥托", vai: "Người đàn ông bí ẩn", mota: "Người đưa Kiana đến Siêu Điện Xã để đổi lấy vũ khí. Hắn và Mei có một giao ước riêng."},
{ma: "cocolia", ten: "Cocolia", goc: "可可利亚", vai: "Bộ Phòng vệ An ninh, Nhân Hợp Liên", mota: "Người phụ trách cao nhất của Bộ Phòng vệ An ninh. Cô luôn lịch thiệp và mỉm cười, nhưng khó đoán được cô đang tính toán điều gì."},
{ma: "gesar", ten: "Tướng Gesar", goc: "格萨尔", vai: "Tướng quân của Nhân Hợp Liên", mota: "Vị tướng nóng nảy, hách dịch, luôn tìm cớ gây khó dễ cho Mei và Siêu Điện Xã."},
{ma: "melin", ten: "Melin", goc: "梅琳", vai: "Người bán tin ở hạ tầng thành phố", mota: "Thương nhân tình báo ung dung và bí hiểm, dường như biết hết mọi chuyện ở hạ tầng. Nguyên tắc của Melin là tiền trao cháo múc."},
{ma: "kevin", ten: "Kevin Kaslana", goc: "凯文·卡斯兰娜", vai: "Thủ lĩnh Trục Hỏa Chi Nga", mota: "Người dẫn dắt tổ chức chống lại Nhân Hợp Liên, xuất thân từ tầng đáy của xã hội. Anh có sức mạnh điều khiển băng giá và sẵn sàng trả mọi giá để thay đổi thế giới."},
{ma: "co-be", ten: "Cô bé", goc: "女孩", vai: "Người sống sót ở vùng Honkai", mota: "Cô bé đầy thương tích mà Kiana gặp trong nhiệm vụ đầu tiên. Cô bé tin tưởng và coi Kiana là người hùng của mình."}
];
