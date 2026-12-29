// Nội dung nút "Giới thiệu" và "Nhân vật". Sửa chữ ở đây rồi tăng ?v= trong index.html.
const GIOI_THIEU = [
["Cốt truyện", "Năm 2044, thảm họa Honkai đã phá hủy 87% đất liền trên Trái Đất. Nhân loại xóa bỏ ranh giới quốc gia, lập nên Nhân Hợp Liên và cầm cự suốt hai mươi năm nhờ vũ khí tối thượng Binh Thần của Siêu Điện Xã."],
["", "Tại thành phố Trường Không, một cô gái không tên được đưa đến Siêu Điện Xã làm vật thí nghiệm. Tiến sĩ Mei đặt tên cho cô là Kiana. Từ đó, Kiana bắt đầu tìm hiểu thế giới bên ngoài và đi tìm lý do để sống."],
["Tác phẩm", "Era ZERO (归零纪元) là phần truyện của Houkai Gakuen 2, do miHoYo phát triển."],
["Bản web này", "Bản fan làm, phi thương mại, đọc thẳng trên trình duyệt. Truyện có 29 chương; tên chương do người làm web đặt. Lời thoại hiện là tiếng Trung, chép lại từ video nên có thể còn sai sót. Nền của nhiều cảnh đang là màu tạm."],
["Cách đọc", "Bấm vào màn hình, phím cách, Enter hoặc mũi tên phải để sang câu tiếp theo. Truyện tự nhớ chỗ đang đọc, ngoài ra có 12 ô lưu. Bản lưu nằm trong trình duyệt của bạn."],
["Bản quyền", "Nhân vật, hình ảnh và cốt truyện © miHoYo."]
];
// Mục Nhân vật: mỗi phe là một ghim trên bản đồ. x, y: vị trí ghim (% ngang, % dọc). pv: link video (không có thì bỏ).
// nguoi: ma = mã sprite trong truyen.js; mota: mỗi phần tử là một đoạn.
// Hồ sơ Otto, Cocolia, Kevin, Mei, Kiana, Himeko, Yssring dịch từ trang chính thức
// https://webstatic.mihoyo.com/bh2/event/e20200619dlc/index.html ; những người còn lại viết theo lời thoại trong truyện.
const PHE = [
{ten: "Thiên Khải Giáo Hội", goc: "天启教会", x: 18, y: 24, pv: "https://uploadstatic.mihoyo.com/bh2/upload/event/202005/site1_1590143885_6341.mp4", nguoi: [
  {ma: "otto", ten: "Otto", goc: "奥托", mota: ["Giáo chủ Thiên Khải Giáo Hội, người tôn sùng thuyết tiến hóa Honkai và lập nên giáo hội. Hắn truyền bá tà thuyết rằng Honkai sẽ cứu rỗi người đời khỏi đau khổ, vì vậy bị Nhân Hợp Liên vây quét. Thế nhưng Otto lại có mối liên hệ mật thiết với Siêu Điện Xã và được họ ngầm hậu thuẫn.", "Lý thuyết của Otto không phải hoàn toàn vô căn cứ. Hắn đã tìm ra mấu chốt của nó: một quân cờ mang tên “Thánh nữ”. Otto lặng lẽ đứng sau màn quan sát cục diện, không ai biết mục đích của hắn là gì."]}]},
{ten: "Nhân Hợp Liên", goc: "人合联", x: 50, y: 17, nguoi: [
  {ma: "cocolia", ten: "Cocolia", goc: "可可利亚", mota: ["Nguyên thượng tướng Nga. Nhờ thủ đoạn quân sự và chính trị cao tay, sau khi Nhân Hợp Liên thành lập, cô từng bước dựa vào chính phủ mục nát để thăng lên chức vụ trọng yếu trong quân đội.", "Khác với một Nhân Hợp Liên chỉ mong yên ổn giữ mình, Cocolia muốn dùng cách của riêng mình để giành lấy cơ hội cải cách. Tuy hiện giờ phải nép mình dưới chính sách cầu an, cô vẫn không ngừng tìm điểm đột phá để thay đổi hiện trạng."]},
  {ma: "gesar", ten: "Tướng Gesar", goc: "格萨尔", mota: ["Tướng quân của Nhân Hợp Liên, cấp trên của Cocolia. Ông ta nóng nảy, hách dịch và luôn tìm cớ gây khó dễ cho Mei cùng Siêu Điện Xã."]}]},
{ten: "Trục Hỏa Chi Nga", goc: "逐火之蛾", x: 82, y: 56, pv: "https://uploadstatic.mihoyo.com/bh2/upload/event/202005/site3_1590143920_2540.mp4", nguoi: [
  {ma: "kevin", ten: "Kevin", goc: "凯文", mota: ["Chàng trai xuất thân từ khu ổ chuột. Để chống lại sự bất công và áp bức của Nhân Hợp Liên với dân nghèo, anh tập hợp những người mất nhà cửa thành một tổ chức phản kháng mang tên “Trục Hỏa Chi Nga”.", "Với cương vị thủ lĩnh, Kevin dùng mưu lược và thực lực hơn người để vạch ra hàng loạt cuộc tập kích nhắm vào Nhân Hợp Liên, nhằm giành quyền độc lập và tự trị cho khu dân nghèo."]}]},
{ten: "Siêu Điện Xã", goc: "超电社", x: 53, y: 82, pv: "https://uploadstatic.mihoyo.com/bh2/upload/event/202005/site4_1590143947_7962.mp4", nguoi: [
  {ma: "mei", ten: "Tiến sĩ Mei", goc: "芽衣", mota: ["Xã trưởng đương nhiệm của Siêu Điện Xã, con gái của xã trưởng tiền nhiệm Raiden Ryoma. Cô kế thừa tri thức trong não cha mình, tiếp tục thúc đẩy kế hoạch Binh Thần để đối phó với Honkai thú cấp hành tinh sắp tới. Tính cách chín chắn, điềm tĩnh, là cô gái băng giá không giao du với ai ngoài việc nghiên cứu. Người đời gọi cô là thiếu nữ thiên tài, vị cứu tinh cuối cùng, nhưng không ai biết trong lòng cô nghĩ gì.", "Đối mặt với số mệnh không thể trốn tránh từ lúc chào đời, sau khi chứng kiến sự vô tri và ngu muội của loài người, tiến sĩ Mei bắt đầu hoài nghi sứ mệnh của mình và chán ghét nhân loại."]},
  {ma: "kiana", ten: "Kiana", goc: "琪亚娜", mota: ["Cô gái bí ẩn xuất thân từ khu ổ chuột, trên người dường như ẩn giấu bí mật nào đó liên quan đến Honkai. Sau cuộc giao dịch ngầm giữa Thiên Khải Giáo Hội và Siêu Điện Xã, cô trở thành đối tượng được tiến sĩ Mei chú ý.", "Hiện là thành viên đội Nữ Võ Thần của Siêu Điện Xã."]},
  {ma: "himeko", ten: "Himeko", goc: "姬子", mota: ["Con gái của Murata Ryusuke, nhà khoa học của Siêu Điện Xã đã bỏ mạng vì nghiên cứu Honkai. Không muốn đi vào vết xe đổ của cha, cô từ bỏ việc kế thừa thành quả nghiên cứu của ông để trở thành cận vệ riêng bảo vệ Mei.", "Himeko nhìn thấy ở Mei hình bóng của chính mình ngày trước, nên thầm quyết tâm phải bảo vệ cô gái này thật tốt."]},
  {ma: "yssring", ten: "Yssring", goc: "伊瑟琳", mota: ["Nghiên cứu viên thực tập mới vào Siêu Điện Xã, được mệnh danh là thiếu nữ thiên tài của Bắc Mỹ. Cô ngưỡng mộ Mei và nỗ lực để trở thành nhà khoa học vĩ đại như Mei.", "Bình thường cô u ám, lập dị, nhưng thỉnh thoảng lại nảy ra những ý tưởng và hành động kỳ lạ. Yssring hay chủ động trình bày ý kiến riêng với Mei, nên Mei cũng khá có hứng thú với cô."]},
  {ma: "kika", ten: "Kika", goc: "无色辉火", mota: ["Thành viên đội Nữ Võ Thần, tay súng bắn tỉa. Cô độc miệng, hay cãi nhau với Himeko và không ưa người mới, nhưng cứ gặp Mei là ngoan ngoãn hẳn vì rất ngưỡng mộ tiến sĩ."]}]},
{ten: "Hạ tầng thành phố", goc: "下层区", x: 52, y: 47, nguoi: [
  {ma: "melin", ten: "Melin", goc: "梅琳", mota: ["Thương nhân tình báo ung dung và bí hiểm, dường như biết hết mọi chuyện ở hạ tầng. Nguyên tắc của Melin là tiền trao cháo múc."]}]},
{ten: "Vùng Honkai", goc: "崩坏区域", x: 24, y: 62, nguoi: [
  {ma: "co-be", ten: "Cô bé", goc: "女孩", mota: ["Cô bé đầy thương tích mà Kiana gặp trong nhiệm vụ đầu tiên. Cô bé tin tưởng và coi Kiana là người hùng của mình."]}]}
];
