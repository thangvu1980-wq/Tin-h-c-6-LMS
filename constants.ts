import { Chapter, Lesson, QuizQuestion, Exam, ExamQuestionType, CognitiveLevel, LessonEssay } from './types';

export const CURRICULUM: Chapter[] = [
  {
    id: 'ch1',
    title: 'Chủ đề 1: Máy tính và cộng đồng',
    lessons: [
      {
        id: 'l1',
        order: 1,
        title: 'Bài 1: Thông tin và dữ liệu',
        description: 'Phân biệt thông tin và dữ liệu, tầm quan trọng của thông tin.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/a24d08e0-c6e3-4f9e-bc43-228065094247/Thng_tin_v_d_liu.jpg?table=block&id=420c24c2-902e-4364-968b-980092496739&spaceId=866bd267-33a5-4200-8451-b856f66922b9&expirationTimestamp=1741341600000&signature=g8-jL4l8jG4l8jG4l8jG4l8jG4l8jG4l8jG4l8jG4l8&downloadName=X%E1%BB%AD+l%C3%BD+th%C3%B4ng+tin.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=_vzDIOEbXT0',
        content: `
# 1. Thông tin và dữ liệu

- **Thông tin (Information):** Là những gì mang lại cho chúng ta hiểu biết về thế giới xung quanh và về chính bản thân mình.
- **Dữ liệu (Data):** Là các số, văn bản, hình ảnh, âm thanh,... được dùng để đại diện cho thông tin trong máy tính.
- **Vật mang tin:** Là phương tiện được dùng để lưu trữ và truyền tải thông tin (ví dụ: giấy, thẻ nhớ, đĩa CD, USB, não bộ con người...).

### Mối quan hệ
Thông tin là nội dung, ý nghĩa. Dữ liệu là hình thức thể hiện.
*Ví dụ:* Dòng chữ "Hôm nay trời nắng" viết trên bảng. 
- Dữ liệu: Các nét chữ viết trên bảng.
- Thông tin: Ý nghĩa về thời tiết mà ta hiểu được.
- Vật mang tin: Cái bảng.

# 2. Tầm quan trọng của thông tin
- Thông tin đem lại sự hiểu biết cho con người.
- Thông tin đúng giúp con người đưa ra những lựa chọn tốt, giúp hoạt động đạt hiệu quả.
        `
      },
      {
        id: 'l2',
        order: 2,
        title: 'Bài 2: Xử lí thông tin',
        description: 'Các bước xử lí thông tin của con người và máy tính.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/f8c8535a-9b48-4390-953b-0103683f125a/X_l_thng_tin.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Xử lí thông tin ở con người
Quá trình xử lí thông tin gồm 4 bước:
1.  **Thu nhận thông tin:** Nhận qua các giác quan (nghe, nhìn, chạm, nếm, ngửi).
2.  **Lưu trữ thông tin:** Ghi nhớ vào não bộ.
3.  **Xử lí thông tin:** Biến đổi thông tin ban đầu thành thông tin mới (suy nghĩ, tính toán, ra quyết định).
4.  **Truyền thông tin:** Chia sẻ với người khác (nói, viết, vẽ...).

# 2. Xử lí thông tin trong máy tính
Máy tính là công cụ hỗ trợ xử lí thông tin hiệu quả.
- **Thiết bị vào (Input):** Bàn phím, chuột, micro, máy quét... (Thu nhận).
- **Bộ xử lí trung tâm (CPU):** Thực hiện tính toán, điều khiển (Xử lí).
- **Bộ nhớ:** RAM, ổ cứng, USB, đĩa quang... (Lưu trữ).
- **Thiết bị ra (Output):** Màn hình, máy in, loa... (Truyền/Hiển thị).
        `
      },
      {
        id: 'l3',
        order: 3,
        title: 'Bài 3: Thông tin trong máy tính',
        description: 'Biểu diễn thông tin và đơn vị đo dung lượng.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/8b911765-b74c-4a30-9b40-967f6772714a/Thng_tin_trong_my_tnh.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Biểu diễn thông tin
Trong máy tính, mọi thông tin (văn bản, hình ảnh, âm thanh) đều được chuyển thành **dãy bit**.
- **Bit:** Là đơn vị nhỏ nhất để biểu diễn thông tin, chỉ gồm hai kí hiệu **0** và **1**.
- Mỗi kí hiệu 0 hoặc 1 gọi là 1 bit.

# 2. Đơn vị đo thông tin
- Đơn vị cơ bản là **Byte (B)**.
- 1 Byte = 8 bit.

### Bảng đơn vị đo:
| Đơn vị | Kí hiệu | Giá trị xấp xỉ |
| :--- | :--- | :--- |
| Kilobyte | KB | 1 nghìn byte |
| Megabyte | MB | 1 triệu byte |
| Gigabyte | GB | 1 tỉ byte |
| Terabyte | TB | 1 nghìn tỉ byte |

*Quy đổi chính xác:* 1 KB = 1024 Byte; 1 MB = 1024 KB...
        `
      }
    ]
  },
  {
    id: 'ch2',
    title: 'Chủ đề 2: Mạng máy tính và Internet',
    lessons: [
      {
        id: 'l4',
        order: 4,
        title: 'Bài 4: Mạng máy tính',
        description: 'Khái niệm, thành phần và lợi ích của mạng máy tính.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/1f750269-1b32-4752-9654-204128038936/Mng_my_tnh.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Mạng máy tính là gì?
Là tập hợp các máy tính và thiết bị được kết nối với nhau để truyền dữ liệu và chia sẻ tài nguyên.

# 2. Các thành phần của mạng
1.  **Thiết bị đầu cuối:** Máy tính, điện thoại, máy in...
2.  **Thiết bị kết nối:** 
    - Bộ chuyển mạch (Switch).
    - Bộ định tuyến (Router).
    - Access Point (Wifi).
    - Dây cáp mạng.
3.  **Phần mềm mạng:** Ứng dụng truyền thông, hệ điều hành mạng.

# 3. Lợi ích
- Chia sẻ dữ liệu.
- Chia sẻ phần cứng (dùng chung máy in).
- Giao tiếp, trao đổi thông tin nhanh chóng.
        `
      },
      {
        id: 'l5',
        order: 5,
        title: 'Bài 5: Internet',
        description: 'Mạng toàn cầu và các đặc điểm chính.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/12716385-d864-4e42-885e-2f8021612450/Internet.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Internet
Internet là mạng liên kết các mạng máy tính trên khắp thế giới.
- **Tính toàn cầu:** Phủ sóng khắp nơi.
- **Tính tương tác:** Người dùng có thể giao tiếp tức thời.
- **Tính dễ tiếp cận:** Có thể tìm kiếm, lưu trữ, trao đổi thông tin mọi lúc mọi nơi.
- **Không chủ sở hữu:** Không thuộc về cá nhân hay tổ chức cụ thể nào.

# 2. Lợi ích của Internet
- Kho tri thức khổng lồ.
- Giải trí (nhạc, phim, game).
- Kết nối bạn bè, người thân.
- Kinh doanh, học tập trực tuyến.
        `
      }
    ]
  },
  {
    id: 'ch3',
    title: 'Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    lessons: [
      {
        id: 'l6',
        order: 6,
        title: 'Bài 6: Mạng thông tin toàn cầu',
        description: 'World Wide Web, trang web và trình duyệt.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/7a0f6534-7a38-4e8c-8f2c-54817088463c/WWW.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. World Wide Web (WWW)
Là hệ thống các **website** trên Internet.
- **Trang siêu văn bản (Hypertext):** Trang văn bản tích hợp hình ảnh, âm thanh và các liên kết (hyperlink).
- **Website:** Tập hợp các trang web liên quan, thường có một địa chỉ truy cập chung.
- **Trang chủ (Homepage):** Trang đầu tiên khi truy cập website.

# 2. Trình duyệt web (Web Browser)
Là phần mềm dùng để truy cập và xem các trang web.
- Ví dụ: Google Chrome, Cốc Cốc, Microsoft Edge, Firefox, Safari.
        `
      },
      {
        id: 'l7',
        order: 7,
        title: 'Bài 7: Tìm kiếm thông tin trên Internet',
        description: 'Sử dụng máy tìm kiếm và từ khoá.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/89f81648-933e-4d43-9828-5c77726487e9/Tm_kim_thng_tin.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Máy tìm kiếm (Search Engine)
Là công cụ giúp tìm kiếm thông tin trên Internet dựa trên yêu cầu của người dùng.
- Ví dụ: Google, Bing, Yahoo.

# 2. Từ khoá (Keyword)
Là từ hoặc cụm từ đại diện cho nội dung cần tìm.
- **Mẹo:** Để tìm kiếm chính xác cụm từ, hãy đặt từ khoá trong dấu ngoặc kép \`" "\`.
  *Ví dụ:* Tìm \`"Hoa phượng vĩ"\` sẽ cho kết quả chính xác hơn là tìm \`Hoa phượng vĩ\`.
        `
      },
      {
        id: 'l8',
        order: 8,
        title: 'Bài 8: Thư điện tử',
        description: 'Sử dụng Email để trao đổi thông tin.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/4b568018-9189-4baf-be77-8071855a8057/Th_in_t.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Thư điện tử (Email)
Dịch vụ gửi và nhận thư qua mạng máy tính.
- **Địa chỉ email:** Có dạng \`tên_đăng_nhập@tên_nhà_cung_cấp\`.
  *Ví dụ:* \`hocsinh6a@gmail.com\`

# 2. Ưu điểm
- Chi phí thấp.
- Thời gian chuyển thư gần như tức thời.
- Có thể gửi kèm tệp tin (văn bản, hình ảnh...).
- Lưu trữ dễ dàng.

# 3. Cấu trúc thư
- **To:** Địa chỉ người nhận.
- **Subject:** Chủ đề thư.
- **Cc/Bcc:** Gửi bản sao.
- **Nội dung:** Phần thân của thư.
- **Attachment:** Tệp đính kèm (nếu có).
        `
      }
    ]
  },
  {
    id: 'ch4',
    title: 'Chủ đề 4: Đạo đức, pháp luật và văn hoá số',
    lessons: [
      {
        id: 'l9',
        order: 9,
        title: 'Bài 9: An toàn thông tin trên Internet',
        description: 'Bảo vệ thông tin cá nhân và phòng tránh rủi ro.',
        // No infographic provided for this lesson, will fallback to default or AI generation.
        content: `
# 1. Tác hại và nguy cơ
- **Thông tin cá nhân bị đánh cắp:** Họ tên, địa chỉ, số điện thoại, mật khẩu...
- **Máy tính bị nhiễm virus/mã độc:** Làm hỏng dữ liệu, mất quyền kiểm soát.
- **Lừa đảo, bắt nạt qua mạng.**
- **Tiếp xúc thông tin độc hại.**

# 2. Quy tắc an toàn
1.  **Giữ bí mật thông tin cá nhân:** Không chia sẻ mật khẩu cho người lạ.
2.  **Không nhấp vào liên kết lạ:** Cẩn thận với email, tin nhắn đáng ngờ.
3.  **Sử dụng phần mềm diệt virus.**
4.  **Giao tiếp văn minh:** Không chửi bới, đe doạ người khác.
5.  **Nhờ sự trợ giúp:** Báo cho người lớn (bố mẹ, thầy cô) khi gặp rắc rối.
        `
      }
    ]
  },
  {
    id: 'ch5',
    title: 'Chủ đề 5: Ứng dụng tin học',
    lessons: [
      {
        id: 'l10',
        order: 10,
        title: 'Bài 10: Sơ đồ tư duy',
        description: 'Cách tổ chức và sắp xếp thông tin trực quan.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/1d640243-7f21-4f56-8a50-681403248384/S__t_duy.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Sơ đồ tư duy (Mind Map)
Là phương pháp ghi chép và sắp xếp thông tin bằng cách sử dụng hình ảnh, màu sắc và từ khoá.
- **Cấu trúc:** Chủ đề chính ở giữa, các nhánh chính toả ra, tiếp theo là các nhánh phụ.

# 2. Lợi ích
- Giúp nhìn thấy bức tranh tổng thể.
- Dễ ghi nhớ và ôn tập.
- Kích thích sự sáng tạo.

# 3. Phần mềm hỗ trợ
- MindMaple Lite, XMind, Draw.io...
        `
      },
      {
        id: 'l11',
        order: 11,
        title: 'Bài 11: Định dạng văn bản',
        description: 'Các chức năng định dạng cơ bản trong soạn thảo.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/744033f7-5120-410e-a4d1-c30c822e0618/nh_dng_vn_bn.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Định dạng văn bản
Là thay đổi kiểu dáng, vị trí của các kí tự, đoạn văn bản để văn bản đẹp và dễ đọc hơn.

# 2. Các loại định dạng
- **Định dạng kí tự:** Phông chữ (Font), Cỡ chữ (Size), Kiểu chữ (B - Đậm, I - Nghiêng, U - Gạch chân), Màu chữ.
- **Định dạng đoạn văn:** Căn lề (Trái, Phải, Giữa, Đều 2 bên), Khoảng cách dòng, Thụt lề.
- **Định dạng trang:** Khổ giấy (A4, Letter...), Hướng giấy (Dọc, Ngang), Lề trang (Margin).
        `
      },
      {
        id: 'l12',
        order: 12,
        title: 'Bài 12: Trình bày thông tin ở dạng bảng',
        description: 'Tạo và chỉnh sửa bảng biểu.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/1297e644-8392-411a-ab60-1e5f8f553926/Trnh_by_thng_tin_dng_bng.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Tạo bảng
Dùng để trình bày thông tin cô đọng, dễ so sánh.
- Lệnh: **Insert > Table**.

# 2. Chỉnh sửa bảng
- **Thêm/Xóa:** Cột (Column), Hàng (Row).
- **Gộp ô (Merge Cells):** Kết hợp nhiều ô thành một.
- **Tách ô (Split Cells):** Chia một ô thành nhiều ô.
- **Thay đổi kích thước:** Kéo thả đường biên của cột hoặc hàng.
        `
      }
    ]
  },
  {
    id: 'ch6',
    title: 'Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính',
    lessons: [
      {
        id: 'l15',
        order: 15,
        title: 'Bài 15: Thuật toán',
        description: 'Khái niệm thuật toán và cách mô tả thuật toán.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/d5705307-e43e-4632-a58d-294082269a91/Thut_ton.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Thuật toán là gì?
Là một dãy các chỉ dẫn từng bước một, rõ ràng, nhằm giải quyết một vấn đề hoặc nhiệm vụ cụ thể.
- **Đầu vào (Input):** Thông tin ban đầu.
- **Đầu ra (Output):** Kết quả nhận được.

# 2. Mô tả thuật toán
- **Cách 1:** Liệt kê các bước (dùng lời văn).
- **Cách 2:** Dùng Sơ đồ khối (Flowchart).

### Các hình khối cơ bản:
- **Hình elip (Ovan):** Bắt đầu / Kết thúc.
- **Hình bình hành:** Nhập / Xuất dữ liệu.
- **Hình chữ nhật:** Xử lí / Tính toán.
- **Hình thoi:** Kiểm tra điều kiện (Rẽ nhánh).
- **Mũi tên:** Hướng thực hiện.
        `
      },
      {
        id: 'l16',
        order: 16,
        title: 'Bài 16: Các cấu trúc điều khiển',
        description: 'Tuần tự, Rẽ nhánh và Lặp.',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/f82f2546-1e64-490e-b7f7-920f04c64376/Cc_cu_trc_iu_khin.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Cấu trúc tuần tự
Các bước thực hiện lần lượt theo thứ tự từ trên xuống dưới, không bỏ sót bước nào.

# 2. Cấu trúc rẽ nhánh (Điều kiện)
Dùng để kiểm tra một điều kiện.
- **Dạng thiếu:** Nếu [Điều kiện đúng] thì [Làm việc A].
- **Dạng đủ:** Nếu [Điều kiện đúng] thì [Làm việc A], ngược lại thì [Làm việc B].

# 3. Cấu trúc lặp
Dùng để thực hiện lặp đi lặp lại một công việc nào đó khi điều kiện còn đúng hoặc lặp với số lần nhất định.
        `
      },
      {
        id: 'l17',
        order: 17,
        title: 'Bài 17: Chương trình máy tính',
        description: 'Viết chương trình đơn giản (Scratch).',
        infographicUrl: 'https://file.notion.so/f/f/866bd267-33a5-4200-8451-b856f66922b9/7047814c-1d02-45e0-b3b4-7d5a0c32d431/Chng_trnh_my_tnh.jpg?id=420c24c2-902e-4364-968b-980092496739&table=block',
        content: `
# 1. Chương trình máy tính
Là tập hợp các lệnh được viết bằng ngôn ngữ lập trình để máy tính thực hiện.
- **Ngôn ngữ lập trình:** Ngôn ngữ dùng để viết chương trình (ví dụ: Scratch, Python, C++, Java).

# 2. Môi trường lập trình Scratch
- Sử dụng các khối lệnh (Block) ghép lại với nhau như trò chơi xếp hình.
- Phù hợp cho người mới bắt đầu để hiểu về tư duy lập trình và thuật toán.
- Các nhóm lệnh chính: Chuyển động, Hiển thị, Âm thanh, Sự kiện, Điều khiển...
        `
      }
    ]
  }
];

// Comprehensive quiz data derived from Textbook and Workbook exercises
export const SAMPLE_ESSAYS: Record<string, LessonEssay[]> = {
  'l1': [
    {
      id: 'l1_e1',
      question: 'Tại sao nói "Thông tin đem lại sự hiểu biết cho con người"? Hãy lấy ví dụ minh hoạ.',
      hint: 'Hãy nghĩ về việc em đọc sách, xem tin tức hay nghe thầy cô giảng bài. Những hoạt động đó giúp em biết thêm điều gì?'
    },
    {
      id: 'l1_e2',
      question: 'Em hãy phân biệt sự khác nhau giữa "Thông tin" và "Dữ liệu" qua ví dụ về một bức ảnh chụp phong cảnh.',
      hint: 'Bức ảnh đó được lưu trong máy tính dưới dạng gì (các điểm ảnh, file jpg...)? Còn khi em nhìn vào bức ảnh, em thấy được nội dung gì (cảnh đẹp, màu sắc...)?'
    },
    {
      id: 'l1_e3',
      question: 'Vật mang tin là gì? Kể tên 3 vật mang tin mà em thường thấy trong lớp học.',
      hint: 'Vật mang tin là vật chứa đựng thông tin. Trong lớp học có những đồ vật nào chứa chữ viết, hình ảnh hay âm thanh không?'
    }
  ],
  'l2': [
    {
      id: 'l2_e1',
      question: 'Hãy mô tả quá trình xử lí thông tin khi em giải một bài toán đố.',
      hint: 'Bắt đầu từ việc đọc đề bài (Thu nhận), sau đó suy nghĩ cách giải (Xử lí), ghi nhớ công thức (Lưu trữ) và viết lời giải ra giấy (Truyền).'
    },
    {
      id: 'l2_e2',
      question: 'Máy tính giúp con người xử lí thông tin hiệu quả như thế nào?',
      hint: 'Máy tính có thể tính toán nhanh hơn, lưu trữ nhiều hơn và truyền tin đi xa hơn con người không?'
    },
    {
      id: 'l2_e3',
      question: 'Bộ phận nào của máy tính đóng vai trò giống như "bộ não" của con người? Tại sao?',
      hint: 'Bộ phận nào thực hiện các phép tính và điều khiển mọi hoạt động của máy tính?'
    }
  ],
  'l3': [
    {
      id: 'l3_e1',
      question: 'Tại sao máy tính chỉ hiểu được dãy bit (0 và 1)?',
      hint: 'Máy tính hoạt động bằng điện. Điện chỉ có 2 trạng thái cơ bản là gì (có điện/không có điện, tắt/mở)?'
    },
    {
      id: 'l3_e2',
      question: 'Một thẻ nhớ 16GB có thể chứa khoảng bao nhiêu bức ảnh, nếu mỗi bức ảnh có dung lượng 4MB?',
      hint: 'Đổi 16GB ra MB trước (1GB = 1024MB), sau đó thực hiện phép chia.'
    },
    {
      id: 'l3_e3',
      question: 'Em hãy sắp xếp các đơn vị đo thông tin sau theo thứ tự tăng dần: MB, Bit, TB, KB, Byte, GB.',
      hint: 'Nhớ lại bảng đơn vị đo: Bit < Byte < KB < ...'
    }
  ],
  'l4': [
    {
      id: 'l4_e1',
      question: 'Mạng máy tính mang lại lợi ích gì cho việc học tập của em?',
      hint: 'Em có thể tìm tài liệu, học online, hay trao đổi bài với bạn bè qua mạng không?'
    },
    {
      id: 'l4_e2',
      question: 'Kể tên các thiết bị cần thiết để lắp đặt một mạng máy tính đơn giản trong gia đình.',
      hint: 'Cần có máy tính/điện thoại (thiết bị đầu cuối), modem/router (thiết bị kết nối) và dây cáp (nếu có).'
    },
    {
      id: 'l4_e3',
      question: 'Phân biệt thiết bị đầu cuối và thiết bị kết nối.',
      hint: 'Thiết bị nào người dùng trực tiếp sử dụng (máy tính, điện thoại)? Thiết bị nào nằm ở giữa để nối các máy lại với nhau (switch, router)?'
    }
  ],
  'l5': [
    {
      id: 'l5_e1',
      question: 'Internet khác gì so với một mạng máy tính thông thường (như mạng LAN trong phòng máy)?',
      hint: 'Internet có quy mô như thế nào (toàn cầu hay cục bộ)? Ai là chủ sở hữu của nó?'
    },
    {
      id: 'l5_e2',
      question: 'Em hãy nêu một số tác hại nếu sử dụng Internet không đúng cách.',
      hint: 'Nghiện game, tiếp xúc thông tin xấu, bị lừa đảo, hỏng mắt...'
    },
    {
      id: 'l5_e3',
      question: 'Làm thế nào để kết nối Internet cho máy tính của em?',
      hint: 'Cần đăng ký với ai (nhà mạng)? Cần thiết bị gì (modem)?'
    }
  ],
  'l6': [
    {
      id: 'l6_e1',
      question: 'World Wide Web (WWW) có phải là Internet không? Tại sao?',
      hint: 'Internet là hạ tầng mạng (đường đi), còn WWW là dịch vụ (xe cộ, hàng hóa) chạy trên đó. WWW chỉ là một phần của Internet.'
    },
    {
      id: 'l6_e2',
      question: 'Trình duyệt web giúp em làm gì? Kể tên 3 trình duyệt web mà em biết.',
      hint: 'Phần mềm nào giúp em mở và xem các trang web? (Chrome, Cốc Cốc...)'
    },
    {
      id: 'l6_e3',
      question: 'Siêu văn bản (Hypertext) khác văn bản thường ở điểm nào?',
      hint: 'Siêu văn bản có chứa các "liên kết" (link) để nhảy sang trang khác, và có thể tích hợp đa phương tiện.'
    }
  ],
  'l7': [
    {
      id: 'l7_e1',
      question: 'Khi tìm kiếm thông tin, tại sao việc lựa chọn từ khóa lại quan trọng?',
      hint: 'Nếu từ khóa chung chung thì kết quả sẽ thế nào? Nếu từ khóa cụ thể thì kết quả sẽ ra sao?'
    },
    {
      id: 'l7_e2',
      question: 'Làm thế nào để tìm kiếm chính xác một câu thơ hay một định nghĩa trên Google?',
      hint: 'Sử dụng dấu ngoặc kép " " để bao quanh cụm từ cần tìm.'
    },
    {
      id: 'l7_e3',
      question: 'Máy tìm kiếm (như Google) hoạt động như thế nào (theo em hiểu)?',
      hint: 'Nó có đi đọc hết Internet ngay lúc em tìm không, hay nó đã lưu chỉ mục từ trước?'
    }
  ],
  'l8': [
    {
      id: 'l8_e1',
      question: 'So sánh ưu điểm của thư điện tử (Email) so với thư bưu chính (thư tay).',
      hint: 'Về tốc độ, chi phí, khả năng gửi kèm tệp tin...'
    },
    {
      id: 'l8_e2',
      question: 'Giải thích ý nghĩa của các mục To, Cc, Bcc trong khi gửi email.',
      hint: 'To: người nhận chính. Cc: người nhận bản sao (công khai). Bcc: người nhận bản sao (bí mật).'
    },
    {
      id: 'l8_e3',
      question: 'Tại sao cần phải đặt mật khẩu mạnh cho tài khoản email?',
      hint: 'Nếu mất email, kẻ xấu có thể làm gì (đọc trộm thư, mạo danh, lấy lại mật khẩu các tài khoản khác)?'
    }
  ],
  'l9': [
    {
      id: 'l9_e1',
      question: 'Thế nào là thông tin cá nhân? Tại sao cần bảo vệ thông tin cá nhân trên Internet?',
      hint: 'Họ tên, địa chỉ, số điện thoại... Nếu bị lộ thì có thể gặp rắc rối gì (làm phiền, lừa đảo)?'
    },
    {
      id: 'l9_e2',
      question: 'Em sẽ làm gì khi nhận được một email lạ yêu cầu cung cấp mật khẩu hoặc thông tin tài khoản?',
      hint: 'Có nên trả lời hay nhấp vào link không? Hay nên xóa và báo cáo spam?'
    },
    {
      id: 'l9_e3',
      question: 'Virus máy tính là gì? Làm sao để phòng tránh virus?',
      hint: 'Nó là một đoạn mã độc hại. Phòng tránh bằng cách cài phần mềm diệt virus và cẩn thận khi tải file.'
    }
  ],
  'l10': [
    {
      id: 'l10_e1',
      question: 'Sơ đồ tư duy giúp ích gì cho việc học tập của em?',
      hint: 'Nó giúp em ghi nhớ nhanh hơn, ôn tập dễ hơn và nhìn thấy tổng quan bài học.'
    },
    {
      id: 'l10_e2',
      question: 'Nêu các bước cơ bản để tạo một sơ đồ tư duy.',
      hint: 'Xác định chủ đề chính (trung tâm) -> Vẽ các nhánh chính -> Vẽ các nhánh phụ -> Thêm hình ảnh/màu sắc.'
    },
    {
      id: 'l10_e3',
      question: 'Em có thể vẽ sơ đồ tư duy trên giấy hay trên máy tính? Cách nào tiện hơn?',
      hint: 'Cả hai đều được. Máy tính thì dễ chỉnh sửa, chia sẻ. Giấy thì tự do sáng tạo, vẽ tay.'
    }
  ],
  'l11': [
    {
      id: 'l11_e1',
      question: 'Định dạng văn bản nhằm mục đích gì?',
      hint: 'Làm cho văn bản đẹp hơn, dễ đọc hơn và nhấn mạnh các nội dung quan trọng.'
    },
    {
      id: 'l11_e2',
      question: 'Phân biệt định dạng kí tự và định dạng đoạn văn.',
      hint: 'Kí tự: đậm, nghiêng, màu sắc... Đoạn văn: căn lề, khoảng cách dòng, thụt đầu dòng...'
    },
    {
      id: 'l11_e3',
      question: 'Tại sao không nên lạm dụng quá nhiều màu sắc và phông chữ trong một văn bản?',
      hint: 'Nó sẽ làm văn bản bị rối mắt, thiếu chuyên nghiệp và khó đọc.'
    }
  ],
  'l12': [
    {
      id: 'l12_e1',
      question: 'Khi nào thì nên trình bày thông tin dưới dạng bảng?',
      hint: 'Khi cần so sánh, liệt kê danh sách, hoặc trình bày số liệu thống kê.'
    },
    {
      id: 'l12_e2',
      question: 'Nêu các thao tác cơ bản để chỉnh sửa một bảng trong Word.',
      hint: 'Thêm/xóa hàng cột, gộp ô, tách ô, thay đổi độ rộng cột...'
    },
    {
      id: 'l12_e3',
      question: 'Làm thế nào để gộp nhiều ô thành một ô trong bảng?',
      hint: 'Chọn các ô cần gộp -> Chuột phải -> Chọn Merge Cells (hoặc dùng menu Layout).'
    }
  ],
  'l15': [
    {
      id: 'l15_e1',
      question: 'Thuật toán là gì? Cho ví dụ về một thuật toán trong đời sống.',
      hint: 'Là quy trình các bước để giải quyết vấn đề. Ví dụ: Thuật toán nấu cơm, thuật toán đánh răng...'
    },
    {
      id: 'l15_e2',
      question: 'Tại sao cần mô tả thuật toán rõ ràng, chi tiết?',
      hint: 'Để người khác (hoặc máy tính) có thể hiểu và thực hiện đúng, không bị nhầm lẫn.'
    },
    {
      id: 'l15_e3',
      question: 'So sánh cách mô tả thuật toán bằng liệt kê và bằng sơ đồ khối.',
      hint: 'Liệt kê dùng lời văn (dài dòng). Sơ đồ khối dùng hình vẽ (trực quan, dễ nhìn).'
    }
  ],
  'l16': [
    {
      id: 'l16_e1',
      question: 'Cấu trúc rẽ nhánh "Nếu... thì..." xuất hiện như thế nào trong thực tế? Cho ví dụ.',
      hint: 'Nếu trời mưa thì em mặc áo mưa. Nếu đèn đỏ thì dừng lại.'
    },
    {
      id: 'l16_e2',
      question: 'Cấu trúc lặp giúp ích gì trong lập trình?',
      hint: 'Giúp máy tính thực hiện các công việc nhàm chán, lặp đi lặp lại nhiều lần mà không cần viết lại lệnh.'
    },
    {
      id: 'l16_e3',
      question: 'Phân biệt cấu trúc rẽ nhánh dạng thiếu và dạng đủ.',
      hint: 'Dạng thiếu: Chỉ làm gì đó khi điều kiện đúng. Dạng đủ: Làm A khi đúng, làm B khi sai.'
    }
  ],
  'l17': [
    {
      id: 'l17_e1',
      question: 'Chương trình máy tính là gì? Tại sao cần có ngôn ngữ lập trình?',
      hint: 'Là tập hợp các lệnh để máy tính thực hiện. Ngôn ngữ lập trình là cầu nối để con người giao tiếp với máy tính.'
    },
    {
      id: 'l17_e2',
      question: 'Môi trường lập trình Scratch có đặc điểm gì nổi bật phù hợp với học sinh?',
      hint: 'Dùng các khối lệnh lắp ghép (kéo thả), trực quan, màu sắc, dễ hiểu như chơi xếp hình.'
    },
    {
      id: 'l17_e3',
      question: 'Em hãy mô tả kịch bản cho một chương trình đơn giản: Mèo di chuyển và kêu Meow.',
      hint: 'Khi bấm cờ xanh -> Di chuyển 10 bước -> Phát âm thanh Meow.'
    }
  ]
};

export const SAMPLE_QUIZ: Record<string, QuizQuestion[]> = {
  'l1': [
    {
      id: 'l1_q1',
      question: 'Vật nào sau đây là vật mang tin?',
      options: ['Tiếng trống trường', 'Tấm bảng đen', 'Kiến thức trong đầu', 'Cả 3 đều sai'],
      correctAnswer: 1,
      explanation: 'Vật mang tin là vật chứa dữ liệu (chữ viết, hình ảnh...). Tấm bảng đen là vật mang tin.'
    },
    {
      id: 'l1_q2',
      question: 'Dữ liệu trong máy tính được lưu trữ dưới dạng nào?',
      options: ['Văn bản', 'Dãy bit (0 và 1)', 'Âm thanh', 'Hình ảnh'],
      correctAnswer: 1,
      explanation: 'Máy tính chỉ hiểu và xử lý tín hiệu nhị phân (dãy bit gồm số 0 và 1).'
    },
    {
      id: 'l1_q3',
      question: 'Nghe bản tin dự báo thời tiết "Ngày mai trời mưa", em nhận được gì?',
      options: ['Dữ liệu', 'Văn bản', 'Thông tin', 'Vật mang tin'],
      correctAnswer: 2,
      explanation: 'Sự hiểu biết về việc "trời mưa" là thông tin mà não bộ xử lý được từ dữ liệu nghe thấy.'
    }
  ],
  'l2': [
    {
      id: 'l2_q1',
      question: 'Quá trình xử lí thông tin gồm các bước theo thứ tự nào?',
      options: [
        'Xử lí -> Thu nhận -> Lưu trữ -> Truyền',
        'Thu nhận -> Lưu trữ -> Xử lí -> Truyền',
        'Thu nhận -> Xử lí -> Lưu trữ -> Truyền',
        'Truyền -> Thu nhận -> Xử lí -> Lưu trữ'
      ],
      correctAnswer: 2,
      explanation: 'Quy trình chuẩn: Thu nhận (Input) -> Xử lí (Process) -> Lưu trữ (Store) -> Truyền/Xuất (Output).'
    },
    {
      id: 'l2_q2',
      question: 'Trong máy tính, thiết bị nào đóng vai trò là "bộ não" để xử lí thông tin?',
      options: ['Bàn phím', 'Màn hình', 'CPU', 'Ổ cứng'],
      correctAnswer: 2,
      explanation: 'CPU (Central Processing Unit) là bộ xử lý trung tâm, thực hiện tính toán và điều khiển.'
    },
    {
      id: 'l2_q3',
      question: 'Hoạt động "Ghi chép bài vào vở" thuộc bước nào?',
      options: ['Thu nhận', 'Lưu trữ', 'Xử lí', 'Truyền'],
      correctAnswer: 1,
      explanation: 'Ghi vào vở là hành động lưu trữ thông tin để xem lại sau này.'
    }
  ],
  'l3': [
    {
      id: 'l3_q1',
      question: '1 Byte bằng bao nhiêu Bit?',
      options: ['2', '8', '10', '1024'],
      correctAnswer: 1,
      explanation: 'Quy ước cơ bản: 1 Byte = 8 Bit.'
    },
    {
      id: 'l3_q2',
      question: 'Đơn vị đo dung lượng nào lớn nhất trong các đơn vị sau?',
      options: ['KB', 'MB', 'GB', 'Byte'],
      correctAnswer: 2,
      explanation: 'Thứ tự tăng dần: Byte < KB < MB < GB < TB.'
    },
    {
      id: 'l3_q3',
      question: 'Dãy bit là gì?',
      options: ['Là dãy số từ 0 đến 9', 'Là dãy các kí tự chữ cái', 'Là dãy chỉ gồm hai kí hiệu 0 và 1', 'Là dãy âm thanh'],
      correctAnswer: 2,
      explanation: 'Bit viết tắt của Binary Digit (số nhị phân), chỉ có 2 giá trị 0 hoặc 1.'
    }
  ],
  'l4': [
    {
      id: 'l4_q1',
      question: 'Thiết bị nào sau đây KHÔNG phải là thiết bị đầu cuối?',
      options: ['Máy tính để bàn', 'Máy in', 'Bộ định tuyến (Router)', 'Điện thoại thông minh'],
      correctAnswer: 2,
      explanation: 'Router là thiết bị kết nối mạng, không phải thiết bị đầu cuối (thiết bị người dùng trực tiếp sử dụng).'
    },
    {
      id: 'l4_q2',
      question: 'Lợi ích chính của mạng máy tính là gì?',
      options: ['Tiết kiệm điện', 'Chia sẻ tài nguyên và trao đổi thông tin', 'Làm máy tính chạy nhanh hơn', 'Bảo mật tuyệt đối'],
      correctAnswer: 1,
      explanation: 'Mục đích chính của việc nối mạng là để chia sẻ dữ liệu, thiết bị và liên lạc.'
    }
  ],
  'l5': [
    {
      id: 'l5_q1',
      question: 'Ai là chủ sở hữu của Internet?',
      options: ['Google', 'Microsoft', 'Chính phủ Mỹ', 'Không ai cả'],
      correctAnswer: 3,
      explanation: 'Internet là mạng toàn cầu, không thuộc sở hữu của bất kỳ cá nhân hay tổ chức nào.'
    },
    {
      id: 'l5_q2',
      question: 'Để truy cập Internet, người dùng cần đăng ký với ai?',
      options: ['Nhà cung cấp dịch vụ Internet (ISP)', 'Sở giáo dục', 'Công an phường', 'Bưu điện'],
      correctAnswer: 0,
      explanation: 'Chúng ta cần đăng ký dịch vụ với ISP (như Viettel, VNPT, FPT...) để kết nối Internet.'
    }
  ],
  'l6': [
    {
      id: 'l6_q1',
      question: 'WWW là viết tắt của cụm từ nào?',
      options: ['World Wide Web', 'World Win Web', 'Wide World Web', 'Web World Wide'],
      correctAnswer: 0,
      explanation: 'WWW là viết tắt của World Wide Web (Mạng thông tin toàn cầu).'
    },
    {
      id: 'l6_q2',
      question: 'Phần mềm nào dùng để truy cập các trang web?',
      options: ['Word', 'Excel', 'Trình duyệt web (Web Browser)', 'PowerPoint'],
      correctAnswer: 2,
      explanation: 'Trình duyệt web (Chrome, Firefox, Edge...) là công cụ để xem nội dung trên WWW.'
    }
  ],
  'l7': [
    {
      id: 'l7_q1',
      question: 'Để tìm kiếm chính xác một cụm từ, ta đặt cụm từ đó trong dấu gì?',
      options: ['Dấu ngoặc đơn ( )', 'Dấu ngoặc kép " "', 'Dấu ngoặc vuông [ ]', 'Dấu chấm than !'],
      correctAnswer: 1,
      explanation: 'Dấu ngoặc kép " " báo hiệu cho máy tìm kiếm tìm chính xác cụm từ đó theo đúng thứ tự.'
    },
    {
      id: 'l7_q2',
      question: 'Đâu là tên của một máy tìm kiếm phổ biến?',
      options: ['Windows', 'Google', 'Unikey', 'Zalo'],
      correctAnswer: 1,
      explanation: 'Google là máy tìm kiếm (Search Engine) phổ biến nhất hiện nay.'
    }
  ],
  'l8': [
    {
      id: 'l8_q1',
      question: 'Địa chỉ email nào sau đây hợp lệ?',
      options: ['nguyenvanan.gmail.com', 'nguyenvanan@gmail.com', 'nguyenvanan@gmail', '@gmail.com'],
      correctAnswer: 1,
      explanation: 'Địa chỉ email phải có định dạng: ten_dang_nhap@ten_nha_cung_cap (có chứa kí tự @).'
    },
    {
      id: 'l8_q2',
      question: 'Mục "Subject" trong email dùng để làm gì?',
      options: ['Ghi địa chỉ người nhận', 'Ghi nội dung chi tiết', 'Ghi tiêu đề (chủ đề) của thư', 'Đính kèm tệp'],
      correctAnswer: 2,
      explanation: 'Subject là nơi ghi tiêu đề ngắn gọn để người nhận biết thư nói về vấn đề gì.'
    }
  ],
  'l9': [
    {
      id: 'l9_q1',
      question: 'Mật khẩu nào sau đây được coi là mạnh nhất?',
      options: ['123456', 'nguyenvanan', 'Matkhau123', 'H@iDu0ng2023!'],
      correctAnswer: 3,
      explanation: 'Mật khẩu mạnh cần có chữ hoa, chữ thường, số và kí tự đặc biệt.'
    },
    {
      id: 'l9_q2',
      question: 'Khi thấy một liên kết lạ trong email từ người không quen biết, em nên làm gì?',
      options: ['Nhấp vào xem thử', 'Gửi cho bạn bè xem', 'Không nhấp vào và xoá thư', 'Tải về máy'],
      correctAnswer: 2,
      explanation: 'Tuyệt đối không nhấp vào liên kết lạ để tránh virus và lừa đảo.'
    }
  ],
  'l15': [
    {
      id: 'l15_q1',
      question: 'Hình thoi trong sơ đồ khối thuật toán có ý nghĩa gì?',
      options: ['Bắt đầu/Kết thúc', 'Nhập/Xuất dữ liệu', 'Kiểm tra điều kiện', 'Tính toán'],
      correctAnswer: 2,
      explanation: 'Hình thoi dùng để biểu diễn thao tác kiểm tra điều kiện (đúng/sai) để rẽ nhánh.'
    },
    {
      id: 'l15_q2',
      question: 'Input của bài toán "Tính diện tích hình chữ nhật" là gì?',
      options: ['Diện tích', 'Chu vi', 'Chiều dài và chiều rộng', 'Công thức tính'],
      correctAnswer: 2,
      explanation: 'Input (đầu vào) là dữ liệu cần thiết để giải bài toán, ở đây là chiều dài và chiều rộng.'
    }
  ],
  'l16': [
    {
      id: 'l16_q1',
      question: 'Cấu trúc "Nếu... thì..." thuộc loại cấu trúc điều khiển nào?',
      options: ['Tuần tự', 'Rẽ nhánh', 'Lặp', 'Hỗn hợp'],
      correctAnswer: 1,
      explanation: 'Đây là cấu trúc rẽ nhánh (kiểm tra điều kiện).'
    },
    {
      id: 'l16_q2',
      question: 'Vòng lặp trong lập trình dùng để làm gì?',
      options: ['Dừng chương trình', 'Thực hiện một công việc lặp lại nhiều lần', 'Kiểm tra lỗi', 'Tính toán nhanh hơn'],
      correctAnswer: 1,
      explanation: 'Cấu trúc lặp dùng để thực hiện lặp đi lặp lại một lệnh hoặc nhóm lệnh.'
    }
  ]
};

// Exam Data: 70% MCQ (Standard + True/False), 30% Essay
// Each exam totals 10 points.
// Part 1: MCQ + True/False = 7 points
// Part 2: Essay = 3 points
export const SAMPLE_EXAMS: Record<string, Exam> = {
  'ch1': {
    id: 'exam_ch1',
    chapterId: 'ch1',
    title: 'Kiểm tra cuối Chủ đề 1: Máy tính và cộng đồng',
    durationMinutes: 45,
    questions: [
      // --- PART 1: MCQ (3 points, 12 questions x 0.25) ---
      { id: 'q1', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Thành phần nào sau đây KHÔNG phải là vật mang tin?', options: ['Tờ giấy có viết chữ', 'Thẻ nhớ máy ảnh', 'Tiếng còi xe cứu thương', 'Cuốn sách giáo khoa'], correctAnswer: 2 },
      { id: 'q2', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Một Gigabyte (GB) bằng bao nhiêu Megabyte (MB)?', options: ['1000', '1024', '100', '8'], correctAnswer: 1 },
      { id: 'q3', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Tại sao máy tính sử dụng dãy bit để biểu diễn thông tin?', options: ['Vì máy tính thích số 0 và 1', 'Vì máy tính hoạt động bằng điện, chỉ có 2 trạng thái Tắt/Mở', 'Vì dãy bit dễ đọc với con người', 'Vì nó tiết kiệm điện năng nhất'], correctAnswer: 1 },
      { id: 'q4', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Quá trình "Hùng đọc sách và tóm tắt lại nội dung" tương ứng với bước nào trong xử lí thông tin?', options: ['Thu nhận', 'Lưu trữ', 'Xử lí', 'Truyền'], correctAnswer: 2 },
      { id: 'q5', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Đơn vị nhỏ nhất đo thông tin là gì?', options: ['Byte', 'Bit', 'Gram', 'Met'], correctAnswer: 1 },
      { id: 'q6', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Thẻ nhớ 8GB chứa được khoảng bao nhiêu bức ảnh 4MB?', options: ['2000', '200', '500', '1000'], correctAnswer: 0 },
      { id: 'q7', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Bàn phím và Chuột thuộc nhóm thiết bị nào?', options: ['Thiết bị ra', 'Thiết bị vào', 'Bộ nhớ', 'Bộ xử lí'], correctAnswer: 1 },
      { id: 'q8', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Vật mang tin là gì?', options: ['Là vật dùng để lưu trữ và truyền tải thông tin', 'Là các số và văn bản', 'Là sự hiểu biết', 'Là máy tính'], correctAnswer: 0 },
      { id: 'q9', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Để máy tính hiểu được bài văn em gõ, nó phải làm gì?', options: ['Chụp ảnh bài văn', 'Chuyển bài văn thành dãy bit', 'In bài văn ra giấy', 'Đọc to bài văn'], correctAnswer: 1 },
      { id: 'q10', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: '1 Byte bằng bao nhiêu bit?', options: ['2', '8', '10', '16'], correctAnswer: 1 },
      { id: 'q11', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Thông tin là gì?', options: ['Các con số', 'Văn bản viết trên giấy', 'Sự hiểu biết về thế giới xung quanh', 'Dữ liệu trong máy tính'], correctAnswer: 2 },
      { id: 'q12', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Hành động "Gửi email cho bạn" thuộc bước nào?', options: ['Thu nhận', 'Xử lí', 'Lưu trữ', 'Truyền thông tin'], correctAnswer: 3 },

      // --- PART 1B: TRUE/FALSE CLUSTERS (4 points, 4 clusters x 1 point) ---
      {
        id: 'q13',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.COMPREHENSION,
        points: 1.0,
        questionText: 'Mỗi phát biểu sau đây về "Thông tin và Dữ liệu" là Đúng hay Sai?',
        subQuestions: [
          { id: 'q13_1', text: 'Dữ liệu là hình thức thể hiện của thông tin.', isCorrect: true },
          { id: 'q13_2', text: 'Mọi thông tin đều có thể chuyển thành dữ liệu trong máy tính.', isCorrect: true },
          { id: 'q13_3', text: 'Vật mang tin không thể là con người.', isCorrect: false },
          { id: 'q13_4', text: 'Thông tin giống hệt dữ liệu, hai từ này có thể dùng thay thế nhau hoàn toàn.', isCorrect: false },
        ]
      },
      {
        id: 'q14',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.APPLICATION,
        points: 1.0,
        questionText: 'Cho tình huống: "Minh nghe dự báo thời tiết nói ngày mai trời nắng nên quyết định đi dã ngoại". Xác định đúng sai:',
        subQuestions: [
          { id: 'q14_1', text: 'Bản tin dự báo thời tiết là Vật mang tin.', isCorrect: false },
          { id: 'q14_2', text: 'Việc Minh nghe thấy tiếng nói từ Tivi là bước Thu nhận thông tin.', isCorrect: true },
          { id: 'q14_3', text: 'Quyết định đi dã ngoại là kết quả của bước Xử lí thông tin.', isCorrect: true },
          { id: 'q14_4', text: 'Việc Minh nhớ ngày mai đi chơi là bước Truyền thông tin.', isCorrect: false },
        ]
      },
      {
        id: 'q15',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.KNOWLEDGE,
        points: 1.0,
        questionText: 'Các phát biểu sau về đơn vị đo thông tin:',
        subQuestions: [
          { id: 'q15_1', text: 'Bit là đơn vị nhỏ nhất.', isCorrect: true },
          { id: 'q15_2', text: '1 KB = 1000 Byte.', isCorrect: false },
          { id: 'q15_3', text: 'Dung lượng ổ cứng thường đo bằng GB hoặc TB.', isCorrect: true },
          { id: 'q15_4', text: 'Tốc độ mạng internet thường đo bằng Megabyte (MB).', isCorrect: false },
        ]
      },
      {
        id: 'q16',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.0,
        questionText: 'Máy tính bảng (Tablet) có các đặc điểm sau:',
        subQuestions: [
          { id: 'q16_1', text: 'Màn hình cảm ứng vừa là thiết bị vào, vừa là thiết bị ra.', isCorrect: true },
          { id: 'q16_2', text: 'Nó không có CPU vì nó quá mỏng.', isCorrect: false },
          { id: 'q16_3', text: 'Nó có khả năng kết nối mạng không dây.', isCorrect: true },
          { id: 'q16_4', text: 'Nó không thể dùng để soạn thảo văn bản.', isCorrect: false },
        ]
      },

      // --- PART 2: ESSAY (3 points, 2 questions x 1.5) ---
      {
        id: 'q17',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.APPLICATION,
        points: 1.5,
        questionText: 'Em hãy lấy một ví dụ cụ thể về quy trình xử lí thông tin trong đời sống hằng ngày (ví dụ: giải một bài toán, qua đường, nấu ăn...) và phân tích rõ 4 bước: Thu nhận, Lưu trữ, Xử lí, Truyền thông tin trong ví dụ đó.',
        sampleAnswer: 'Ví dụ: Qua đường. 1. Thu nhận: Mắt nhìn thấy đèn đỏ, tai nghe tiếng xe. 2. Lưu trữ: Ghi nhớ luật giao thông (đèn đỏ phải dừng). 3. Xử lí: So sánh tín hiệu đèn với luật, quyết định dừng lại. 4. Truyền: Chân dừng bước, tay ra hiệu xin đường (nếu cần).'
      },
      {
        id: 'q18',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.5,
        questionText: 'Tại sao nói "Thông tin đúng giúp con người đưa ra những lựa chọn tốt"? Hãy nêu một ví dụ minh hoạ trường hợp thông tin sai dẫn đến hậu quả không tốt.',
        sampleAnswer: 'Thông tin đúng giúp ta hiểu rõ tình hình thực tế, từ đó ra quyết định chính xác. Ví dụ: Nếu nhận thông tin sai là "Hôm nay trời không mưa" nên không mang áo mưa, nhưng thực tế trời mưa to, dẫn đến bị ướt và cảm lạnh. Đây là hậu quả của thông tin sai.'
      }
    ]
  },

  'ch2': {
    id: 'exam_ch2',
    chapterId: 'ch2',
    title: 'Kiểm tra cuối Chủ đề 2: Mạng máy tính và Internet',
    durationMinutes: 45,
    questions: [
      // MCQ (12 x 0.25 = 3.0)
      { id: 'ch2_q1', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Mạng máy tính là gì?', options: ['Là hai hay nhiều máy tính kết nối với nhau', 'Là một máy tính độc lập', 'Là mạng điện thoại', 'Là tivi kết nối wifi'], correctAnswer: 0 },
      { id: 'ch2_q2', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Thiết bị nào sau đây dùng để kết nối các máy tính trong mạng?', options: ['Máy in', 'Switch (Bộ chuyển mạch)', 'Webcam', 'Micro'], correctAnswer: 1 },
      { id: 'ch2_q3', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Internet có đặc điểm gì nổi bật?', options: ['Thuộc sở hữu của Mỹ', 'Phạm vi toàn cầu, không ai làm chủ', 'Chỉ dùng để gửi email', 'Chỉ kết nối được 2 máy tính'], correctAnswer: 1 },
      { id: 'ch2_q4', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Lợi ích của việc sử dụng mạng máy tính là gì?', options: ['Chia sẻ dữ liệu và thiết bị', 'Làm máy tính chạy chậm hơn', 'Tốn điện hơn', 'Khó quản lý dữ liệu'], correctAnswer: 0 },
      { id: 'ch2_q5', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Thiết bị nào là thiết bị đầu cuối?', options: ['Dây cáp mạng', 'Router', 'Điện thoại thông minh', 'Switch'], correctAnswer: 2 },
      { id: 'ch2_q6', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Để truy cập Internet tại nhà, em cần đăng ký dịch vụ với ai?', options: ['Công an phường', 'Nhà cung cấp dịch vụ Internet (ISP)', 'Ủy ban nhân dân', 'Bưu điện'], correctAnswer: 1 },
      { id: 'ch2_q7', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Access Point (Wifi) có chức năng gì?', options: ['In tài liệu', 'Phát sóng mạng không dây', 'Lưu trữ dữ liệu', 'Chụp ảnh'], correctAnswer: 1 },
      { id: 'ch2_q8', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Em muốn gửi ảnh cho bạn ở xa, em nên dùng dịch vụ nào?', options: ['Bluetooth', 'Gửi thư tay', 'Email hoặc Zalo qua Internet', 'USB'], correctAnswer: 2 },
      { id: 'ch2_q9', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Thành phần nào KHÔNG thuộc mạng máy tính?', options: ['Thiết bị đầu cuối', 'Thiết bị kết nối', 'Phần mềm mạng', 'Ổ cắm điện'], correctAnswer: 3 },
      { id: 'ch2_q10', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Mạng LAN thường được sử dụng ở đâu?', options: ['Toàn thế giới', 'Trong phạm vi nhỏ như gia đình, văn phòng', 'Giữa các quốc gia', 'Trên vệ tinh'], correctAnswer: 1 },
      { id: 'ch2_q11', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Dây cáp mạng dùng để làm gì?', options: ['Truyền tín hiệu giữa các thiết bị', 'Cấp nguồn điện cho máy tính', 'Làm dây phơi', 'Trang trí'], correctAnswer: 0 },
      { id: 'ch2_q12', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Nếu máy tính không có kết nối mạng, em KHÔNG THỂ làm gì?', options: ['Soạn thảo văn bản', 'Chơi game offline', 'Xem video trực tuyến trên Youtube', 'Vẽ tranh trên Paint'], correctAnswer: 2 },

      // T/F Clusters (4 x 1.0 = 4.0)
      {
        id: 'ch2_tf1',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.COMPREHENSION,
        points: 1.0,
        questionText: 'Phát biểu về các thiết bị mạng:',
        subQuestions: [
          { id: 'ch2_tf1_1', text: 'Router giúp kết nối các mạng lại với nhau.', isCorrect: true },
          { id: 'ch2_tf1_2', text: 'Máy in luôn là thiết bị kết nối mạng.', isCorrect: false },
          { id: 'ch2_tf1_3', text: 'Switch giúp kết nối các máy tính trong cùng một mạng.', isCorrect: true },
          { id: 'ch2_tf1_4', text: 'Điện thoại không thể là thiết bị đầu cuối.', isCorrect: false },
        ]
      },
      {
        id: 'ch2_tf2',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.APPLICATION,
        points: 1.0,
        questionText: 'Về việc sử dụng Wifi công cộng:',
        subQuestions: [
          { id: 'ch2_tf2_1', text: 'Wifi công cộng luôn an toàn tuyệt đối.', isCorrect: false },
          { id: 'ch2_tf2_2', text: 'Nên hạn chế đăng nhập tài khoản ngân hàng khi dùng Wifi quán cafe.', isCorrect: true },
          { id: 'ch2_tf2_3', text: 'Wifi là kết nối có dây.', isCorrect: false },
          { id: 'ch2_tf2_4', text: 'Cần mật khẩu để truy cập một số mạng Wifi bảo mật.', isCorrect: true },
        ]
      },
      {
        id: 'ch2_tf3',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.KNOWLEDGE,
        points: 1.0,
        questionText: 'Về Internet:',
        subQuestions: [
          { id: 'ch2_tf3_1', text: 'Internet là mạng của các mạng.', isCorrect: true },
          { id: 'ch2_tf3_2', text: 'Chỉ có máy tính mới kết nối được Internet.', isCorrect: false },
          { id: 'ch2_tf3_3', text: 'Internet cung cấp kho tri thức khổng lồ.', isCorrect: true },
          { id: 'ch2_tf3_4', text: 'Internet thuộc sở hữu của một công ty duy nhất.', isCorrect: false },
        ]
      },
      {
        id: 'ch2_tf4',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.0,
        questionText: 'Tình huống: Nhà Lan có 3 máy tính nhưng chỉ có 1 dây mạng từ nhà cung cấp.',
        subQuestions: [
          { id: 'ch2_tf4_1', text: 'Lan cần một bộ chia cổng (Switch) hoặc Router wifi để chia sẻ mạng.', isCorrect: true },
          { id: 'ch2_tf4_2', text: 'Lan phải đăng ký 3 đường truyền Internet khác nhau.', isCorrect: false },
          { id: 'ch2_tf4_3', text: 'Các máy tính có thể chia sẻ dữ liệu cho nhau nếu kết nối cùng mạng.', isCorrect: true },
          { id: 'ch2_tf4_4', text: 'Chỉ máy tính nào cắm dây mới vào được mạng.', isCorrect: false }, // Nếu có wifi
        ]
      },

      // Essay (2 x 1.5 = 3.0)
      {
        id: 'ch2_essay1',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.APPLICATION,
        points: 1.5,
        questionText: 'Em hãy so sánh sự khác nhau cơ bản giữa mạng có dây và mạng không dây (Wifi) về sự tiện lợi và tính ổn định.',
        sampleAnswer: 'Mạng có dây: Ổn định cao, tốc độ nhanh, nhưng vướng víu dây cáp, khó di chuyển. Mạng không dây (Wifi): Tiện lợi, thẩm mỹ, dễ dàng di chuyển thiết bị, nhưng tốc độ có thể bị ảnh hưởng bởi vật cản và khoảng cách.'
      },
      {
        id: 'ch2_essay2',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.5,
        questionText: 'Tại sao nói "Internet là kho tri thức khổng lồ"? Em hãy nêu một ví dụ về việc em đã sử dụng Internet để học tập như thế nào.',
        sampleAnswer: 'Internet chứa thông tin từ khắp nơi trên thế giới về mọi lĩnh vực. Ví dụ: Em dùng Internet để tìm kiếm video hướng dẫn giải toán trên Youtube hoặc tra từ điển trực tuyến để học tiếng Anh.'
      }
    ]
  },

  'ch3': {
    id: 'exam_ch3',
    chapterId: 'ch3',
    title: 'Kiểm tra cuối Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    durationMinutes: 45,
    questions: [
      // MCQ
      { id: 'ch3_q1', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'WWW là viết tắt của từ gì?', options: ['World Wide Web', 'World Win Web', 'Web World Wide', 'Wide Web World'], correctAnswer: 0 },
      { id: 'ch3_q2', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Trình duyệt web dùng để làm gì?', options: ['Soạn thảo văn bản', 'Truy cập và xem các trang web', 'Vẽ hình', 'Nghe nhạc offline'], correctAnswer: 1 },
      { id: 'ch3_q3', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Để tìm kiếm thông tin chính xác về cụm từ "Hồ Gươm", em nên làm gì?', options: ['Gõ Hồ Gươm', 'Gõ "Hồ Gươm" (có ngoặc kép)', 'Gõ Ho Guom', 'Gõ *Hồ Gươm*'], correctAnswer: 1 },
      { id: 'ch3_q4', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Máy tìm kiếm phổ biến nhất hiện nay là gì?', options: ['Word', 'Excel', 'Google', 'Zalo'], correctAnswer: 2 },
      { id: 'ch3_q5', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Siêu văn bản (Hypertext) là gì?', options: ['Văn bản chỉ có chữ', 'Văn bản tích hợp hình ảnh, âm thanh và liên kết', 'Văn bản viết tay', 'Văn bản rất dài'], correctAnswer: 1 },
      { id: 'ch3_q6', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Cấu trúc một địa chỉ email chuẩn là?', options: ['tên@nhacungcap', 'tên.nhacungcap', 'tên#nhacungcap', 'www.ten.com'], correctAnswer: 0 },
      { id: 'ch3_q7', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Trong email, mục "To" dùng để làm gì?', options: ['Ghi tiêu đề', 'Ghi địa chỉ người nhận', 'Đính kèm tệp', 'Viết nội dung'], correctAnswer: 1 },
      { id: 'ch3_q8', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Để gửi kèm một bức ảnh trong email, em chọn chức năng nào?', options: ['Send', 'Reply', 'Attachment (Đính kèm)', 'Delete'], correctAnswer: 2 },
      { id: 'ch3_q9', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Website là gì?', options: ['Tập hợp các trang web liên quan', 'Một bức ảnh', 'Một trò chơi', 'Một phần mềm diệt virus'], correctAnswer: 0 },
      { id: 'ch3_q10', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Nếu muốn tìm ảnh hoa hồng, em nên dùng bộ lọc nào trên Google?', options: ['Tin tức', 'Hình ảnh', 'Video', 'Bản đồ'], correctAnswer: 1 },
      { id: 'ch3_q11', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Ưu điểm của thư điện tử so với thư tay?', options: ['Chữ đẹp hơn', 'Gửi nhanh tức thời và chi phí thấp', 'Có mùi thơm', 'Không cần máy tính'], correctAnswer: 1 },
      { id: 'ch3_q12', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Trang chủ (Homepage) là gì?', options: ['Trang cuối cùng của website', 'Trang đầu tiên khi truy cập website', 'Trang chứa thông tin tác giả', 'Trang quảng cáo'], correctAnswer: 1 },

      // T/F Clusters
      {
        id: 'ch3_tf1',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.APPLICATION,
        points: 1.0,
        questionText: 'Khi sử dụng máy tìm kiếm:',
        subQuestions: [
          { id: 'ch3_tf1_1', text: 'Từ khóa càng cụ thể thì kết quả càng chính xác.', isCorrect: true },
          { id: 'ch3_tf1_2', text: 'Kết quả tìm kiếm luôn luôn đúng 100%.', isCorrect: false },
          { id: 'ch3_tf1_3', text: 'Có thể tìm kiếm bằng giọng nói.', isCorrect: true },
          { id: 'ch3_tf1_4', text: 'Google là máy tìm kiếm duy nhất trên thế giới.', isCorrect: false },
        ]
      },
      {
        id: 'ch3_tf2',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.COMPREHENSION,
        points: 1.0,
        questionText: 'Về thư điện tử (Email):',
        subQuestions: [
          { id: 'ch3_tf2_1', text: 'Cần có kết nối Internet để gửi và nhận email.', isCorrect: true },
          { id: 'ch3_tf2_2', text: 'Hai người dùng chung một địa chỉ email được.', isCorrect: false },
          { id: 'ch3_tf2_3', text: 'Mật khẩu email nên dễ đoán để khỏi quên.', isCorrect: false },
          { id: 'ch3_tf2_4', text: 'Tên đăng nhập email không được chứa dấu cách.', isCorrect: true },
        ]
      },
      {
        id: 'ch3_tf3',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.APPLICATION,
        points: 1.0,
        questionText: 'Khi nhận được email từ người lạ:',
        subQuestions: [
          { id: 'ch3_tf3_1', text: 'Nên mở ngay mọi liên kết bên trong.', isCorrect: false },
          { id: 'ch3_tf3_2', text: 'Cảnh giác với các tệp đính kèm có thể chứa virus.', isCorrect: true },
          { id: 'ch3_tf3_3', text: 'Nếu email thông báo trúng thưởng lớn, chắc chắn là thật.', isCorrect: false },
          { id: 'ch3_tf3_4', text: 'Có thể đánh dấu là Spam (Thư rác).', isCorrect: true },
        ]
      },
      {
        id: 'ch3_tf4',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.KNOWLEDGE,
        points: 1.0,
        questionText: 'Các phần mềm sau đây có phải là Trình duyệt web không?',
        subQuestions: [
          { id: 'ch3_tf4_1', text: 'Google Chrome.', isCorrect: true },
          { id: 'ch3_tf4_2', text: 'Microsoft PowerPoint.', isCorrect: false },
          { id: 'ch3_tf4_3', text: 'Coc Coc.', isCorrect: true },
          { id: 'ch3_tf4_4', text: 'Unikey.', isCorrect: false },
        ]
      },

      // Essay
      {
        id: 'ch3_essay1',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.APPLICATION,
        points: 1.5,
        questionText: 'Em hãy nêu các bước để tìm kiếm thông tin về "Cách làm bánh chưng" trên Internet và lưu lại hình ảnh chiếc bánh chưng vào máy tính.',
        sampleAnswer: 'B1: Mở trình duyệt web. B2: Vào máy tìm kiếm Google. B3: Gõ từ khóa "Cách làm bánh chưng" và nhấn Enter. B4: Chọn thẻ Hình ảnh. B5: Nháy chuột phải vào ảnh ưng ý, chọn "Lưu hình ảnh thành..." (Save image as) và chọn thư mục lưu.'
      },
      {
        id: 'ch3_essay2',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.5,
        questionText: 'Giả sử em muốn gửi bài tập về nhà cho cô giáo qua Email. Hãy mô tả cấu trúc bức thư em sẽ viết (Tiêu đề, Nội dung, Đính kèm).',
        sampleAnswer: 'To: (Email cô giáo). Subject: Nộp bài tập Tin học - Tên em - Lớp. Nội dung: "Em chào cô, em xin gửi cô bài tập về nhà ạ. Em chúc cô một ngày vui vẻ!". Đính kèm: Chọn tệp văn bản bài làm.'
      }
    ]
  },

  'ch4': {
    id: 'exam_ch4',
    chapterId: 'ch4',
    title: 'Kiểm tra cuối Chủ đề 4: Đạo đức, pháp luật và văn hoá số',
    durationMinutes: 45,
    questions: [
      // MCQ
      { id: 'ch4_q1', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Thông tin cá nhân nào sau đây cần được bảo vệ bí mật?', options: ['Tên trường đang học', 'Mật khẩu tài khoản', 'Sở thích ăn uống', 'Tên môn học yêu thích'], correctAnswer: 1 },
      { id: 'ch4_q2', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Khi đặt mật khẩu, em nên làm gì?', options: ['Dùng tên mình cho dễ nhớ', 'Dùng ngày sinh', 'Dùng dãy số 123456', 'Kết hợp chữ hoa, chữ thường, số và kí tự đặc biệt'], correctAnswer: 3 },
      { id: 'ch4_q3', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Virus máy tính là gì?', options: ['Là một loại vi khuẩn gây bệnh cho người', 'Là đoạn mã độc hại có thể phá hoại dữ liệu', 'Là bụi bẩn bám trên màn hình', 'Là phần mềm giúp máy chạy nhanh hơn'], correctAnswer: 1 },
      { id: 'ch4_q4', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Nếu bị bắt nạt qua mạng, em nên làm gì?', options: ['Im lặng chịu đựng', 'Chửi lại đối phương', 'Chặn liên lạc và báo cho người lớn', 'Xóa tài khoản bỏ trốn'], correctAnswer: 2 },
      { id: 'ch4_q5', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Hành vi nào là vi phạm bản quyền?', options: ['Tự viết bài văn', 'Sao chép bài của người khác nhận là của mình', 'Trích dẫn nguồn rõ ràng', 'Mua sách bản quyền'], correctAnswer: 1 },
      { id: 'ch4_q6', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Tại sao không nên nhấp vào liên kết lạ?', options: ['Sợ tốn tiền', 'Có nguy cơ nhiễm virus hoặc bị lừa đảo', 'Sợ hỏng chuột', 'Sợ mất điện'], correctAnswer: 1 },
      { id: 'ch4_q7', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Khi giao tiếp trên mạng, thái độ nào là đúng đắn?', options: ['Thô lỗ, cục cằn', 'Lịch sự, tôn trọng người khác', 'Viết toàn chữ in hoa', 'Spam tin nhắn liên tục'], correctAnswer: 1 },
      { id: 'ch4_q8', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Phần mềm diệt virus giúp gì?', options: ['Tăng tốc độ mạng', 'Phát hiện và loại bỏ mã độc', 'Làm đẹp giao diện', 'Chơi game'], correctAnswer: 1 },
      { id: 'ch4_q9', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Thông tin nào KHÔNG nên chia sẻ công khai trên mạng xã hội?', options: ['Địa chỉ nhà riêng cụ thể', 'Ảnh phong cảnh', 'Cảm nghĩ về cuốn sách', 'Bài hát yêu thích'], correctAnswer: 0 },
      { id: 'ch4_q10', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Hậu quả của việc nghiện Internet là gì?', options: ['Học giỏi hơn', 'Sức khỏe giảm sút, bỏ bê học tập', 'Có nhiều bạn bè tốt', 'Biết nhiều kiến thức hơn'], correctAnswer: 1 },
      { id: 'ch4_q11', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: '"Văn hóa số" bao gồm điều gì?', options: ['Ứng xử văn minh trên môi trường mạng', 'Biết sửa máy tính', 'Sở hữu máy tính xịn', 'Chơi game giỏi'], correctAnswer: 0 },
      { id: 'ch4_q12', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Em thấy bạn đăng ảnh dìm hàng người khác, em nên làm gì?', options: ['Bấm like và chia sẻ', 'Bình luận chê bai hùa theo', 'Khuyên bạn gỡ bỏ hoặc báo cáo vi phạm', 'Lưu ảnh về máy'], correctAnswer: 2 },

      // T/F Clusters
      {
        id: 'ch4_tf1',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.APPLICATION,
        points: 1.0,
        questionText: 'Đánh giá các hành vi sau:',
        subQuestions: [
          { id: 'ch4_tf1_1', text: 'Chia sẻ mật khẩu Facebook cho bạn thân.', isCorrect: false },
          { id: 'ch4_tf1_2', text: 'Đăng xuất tài khoản khi dùng máy tính công cộng.', isCorrect: true },
          { id: 'ch4_tf1_3', text: 'Sử dụng phần mềm bẻ khóa (crack).', isCorrect: false },
          { id: 'ch4_tf1_4', text: 'Xin phép tác giả trước khi sử dụng ảnh của họ.', isCorrect: true },
        ]
      },
      {
        id: 'ch4_tf2',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.KNOWLEDGE,
        points: 1.0,
        questionText: 'Về virus máy tính:',
        subQuestions: [
          { id: 'ch4_tf2_1', text: 'Virus có thể lây lan qua USB.', isCorrect: true },
          { id: 'ch4_tf2_2', text: 'Virus chỉ lây qua Internet.', isCorrect: false },
          { id: 'ch4_tf2_3', text: 'Máy tính bị nhiễm virus có thể chạy chậm hoặc mất dữ liệu.', isCorrect: true },
          { id: 'ch4_tf2_4', text: 'Chỉ cần tắt máy là hết virus.', isCorrect: false },
        ]
      },
      {
        id: 'ch4_tf3',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.0,
        questionText: 'Quy tắc 5K trong an toàn thông tin (tương tự y tế nhưng áp dụng cho số):',
        subQuestions: [
          { id: 'ch4_tf3_1', text: 'Không tin tưởng tuyệt đối người lạ trên mạng.', isCorrect: true },
          { id: 'ch4_tf3_2', text: 'Không chia sẻ thông tin cá nhân bừa bãi.', isCorrect: true },
          { id: 'ch4_tf3_3', text: 'Không cần cài phần mềm diệt virus.', isCorrect: false },
          { id: 'ch4_tf3_4', text: 'Không nhấp vào liên kết đáng ngờ.', isCorrect: true },
        ]
      },
      {
        id: 'ch4_tf4',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.COMPREHENSION,
        points: 1.0,
        questionText: 'Về bản quyền:',
        subQuestions: [
          { id: 'ch4_tf4_1', text: 'Tác phẩm văn học, nghệ thuật trên mạng là tài sản của tác giả.', isCorrect: true },
          { id: 'ch4_tf4_2', text: 'Cứ thấy trên Google là được dùng thoải mái.', isCorrect: false },
          { id: 'ch4_tf4_3', text: 'Sao chép y nguyên bài văn mẫu trên mạng để nộp là đạo văn.', isCorrect: true },
          { id: 'ch4_tf4_4', text: 'Phần mềm miễn phí thì không có bản quyền.', isCorrect: false }, // Vẫn có, chỉ là cho phép dùng free
        ]
      },

      // Essay
      {
        id: 'ch4_essay1',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.APPLICATION,
        points: 1.5,
        questionText: 'Em nhận được một email từ "Admin" yêu cầu cung cấp mật khẩu để xác minh tài khoản, nếu không sẽ bị khóa. Em sẽ xử lí như thế nào?',
        sampleAnswer: 'Đây là dấu hiệu lừa đảo. Tuyệt đối không cung cấp mật khẩu. Không nhấp vào bất kỳ liên kết nào trong email. Báo cáo thư rác và xóa email đó.'
      },
      {
        id: 'ch4_essay2',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.5,
        questionText: 'Tại sao chúng ta cần phải giao tiếp lịch sự và có văn hóa trên mạng xã hội? Nêu hậu quả của việc "ném đá" giấu mặt.',
        sampleAnswer: 'Cần lịch sự để xây dựng môi trường mạng lành mạnh, tôn trọng người khác cũng là tôn trọng mình. "Ném đá" gây tổn thương tinh thần sâu sắc cho nạn nhân, có thể dẫn đến trầm cảm. Người ném đá cũng có thể bị pháp luật xử lý nếu xúc phạm danh dự người khác.'
      }
    ]
  },

  'ch5': {
    id: 'exam_ch5',
    chapterId: 'ch5',
    title: 'Kiểm tra cuối Chủ đề 5: Ứng dụng tin học',
    durationMinutes: 45,
    questions: [
      // MCQ
      { id: 'ch5_q1', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Sơ đồ tư duy giúp ích gì?', options: ['Soạn thảo văn bản dài', 'Ghi nhớ và tóm tắt thông tin trực quan', 'Tính toán số liệu', 'Chỉnh sửa ảnh'], correctAnswer: 1 },
      { id: 'ch5_q2', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Thành phần chính của sơ đồ tư duy gồm?', options: ['Chủ đề chính, nhánh, từ khóa, hình ảnh', 'Các đoạn văn dài', 'Bảng biểu số liệu', 'Các công thức toán học'], correctAnswer: 0 },
      { id: 'ch5_q3', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Phím tắt nào để in đậm văn bản?', options: ['Ctrl + I', 'Ctrl + U', 'Ctrl + B', 'Ctrl + C'], correctAnswer: 2 },
      { id: 'ch5_q4', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Định dạng đoạn văn bản bao gồm?', options: ['Phông chữ, màu chữ', 'Căn lề, khoảng cách dòng, thụt đầu dòng', 'Chèn hình ảnh', 'Lưu tệp'], correctAnswer: 1 },
      { id: 'ch5_q5', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Để tạo bảng trong Word, em vào thẻ nào?', options: ['Home', 'Insert', 'Layout', 'View'], correctAnswer: 1 },
      { id: 'ch5_q6', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Muốn gộp nhiều ô thành một ô trong bảng, em dùng lệnh gì?', options: ['Split Cells', 'Merge Cells', 'Delete Cells', 'Insert Rows'], correctAnswer: 1 },
      { id: 'ch5_q7', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Tác dụng của công cụ "Find and Replace" (Tìm kiếm và thay thế)?', options: ['Tìm và sửa lỗi nhanh chóng cho toàn bộ văn bản', 'Xóa văn bản', 'Tô màu văn bản', 'In văn bản'], correctAnswer: 0 },
      { id: 'ch5_q8', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Căn lề nào thường dùng cho tiêu đề chính giữa trang?', options: ['Căn trái', 'Căn phải', 'Căn giữa', 'Căn đều 2 bên'], correctAnswer: 2 },
      { id: 'ch5_q9', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Phần mềm nào hỗ trợ vẽ sơ đồ tư duy?', options: ['MindMaple Lite', 'Paint', 'Unikey', 'Windows Explorer'], correctAnswer: 0 },
      { id: 'ch5_q10', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Để thay đổi hướng giấy in (ngang/dọc), em chọn mục nào trong Page Setup?', options: ['Margins', 'Orientation', 'Size', 'Columns'], correctAnswer: 1 },
      { id: 'ch5_q11', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Tại sao cần định dạng văn bản?', options: ['Để văn bản đẹp hơn, dễ đọc và nhấn mạnh nội dung quan trọng', 'Để văn bản dài hơn', 'Để máy tính không bị lỗi', 'Để tốn ít mực in hơn'], correctAnswer: 0 },
      { id: 'ch5_q12', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Phím tắt Ctrl + S dùng để làm gì?', options: ['Sao chép', 'Dán', 'Lưu văn bản', 'Cắt'], correctAnswer: 2 },

      // T/F Clusters
      {
        id: 'ch5_tf1',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.APPLICATION,
        points: 1.0,
        questionText: 'Về quy tắc tạo sơ đồ tư duy:',
        subQuestions: [
          { id: 'ch5_tf1_1', text: 'Chủ đề chính nằm ở góc tờ giấy.', isCorrect: false },
          { id: 'ch5_tf1_2', text: 'Nên sử dụng nhiều màu sắc để phân biệt các nhánh.', isCorrect: true },
          { id: 'ch5_tf1_3', text: 'Chỉ được dùng từ ngữ, không được vẽ hình.', isCorrect: false },
          { id: 'ch5_tf1_4', text: 'Từ khóa nên ngắn gọn.', isCorrect: true },
        ]
      },
      {
        id: 'ch5_tf2',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.KNOWLEDGE,
        points: 1.0,
        questionText: 'Phân loại định dạng:',
        subQuestions: [
          { id: 'ch5_tf2_1', text: 'Thay đổi phông chữ là định dạng kí tự.', isCorrect: true },
          { id: 'ch5_tf2_2', text: 'Căn lề là định dạng kí tự.', isCorrect: false },
          { id: 'ch5_tf2_3', text: 'Thay đổi khổ giấy là định dạng trang.', isCorrect: true },
          { id: 'ch5_tf2_4', text: 'In đậm là định dạng đoạn văn.', isCorrect: false },
        ]
      },
      {
        id: 'ch5_tf3',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.APPLICATION,
        points: 1.0,
        questionText: 'Thao tác với bảng:',
        subQuestions: [
          { id: 'ch5_tf3_1', text: 'Có thể thêm cột vào bên trái hoặc bên phải cột đang chọn.', isCorrect: true },
          { id: 'ch5_tf3_2', text: 'Không thể xóa một hàng trong bảng.', isCorrect: false },
          { id: 'ch5_tf3_3', text: 'Độ rộng các cột có thể điều chỉnh được.', isCorrect: true },
          { id: 'ch5_tf3_4', text: 'Nội dung trong ô bảng không thể định dạng văn bản.', isCorrect: false },
        ]
      },
      {
        id: 'ch5_tf4',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.0,
        questionText: 'Sử dụng phần mềm soạn thảo:',
        subQuestions: [
          { id: 'ch5_tf4_1', text: 'Có thể chèn ảnh vào văn bản để minh họa.', isCorrect: true },
          { id: 'ch5_tf4_2', text: 'Chức năng Undo (Ctrl+Z) giúp quay lại thao tác trước đó.', isCorrect: true },
          { id: 'ch5_tf4_3', text: 'Văn bản soạn thảo xong không cần lưu cũng được.', isCorrect: false },
          { id: 'ch5_tf4_4', text: 'Có thể tìm kiếm một từ và thay thế bằng từ khác tự động.', isCorrect: true },
        ]
      },

      // Essay
      {
        id: 'ch5_essay1',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.APPLICATION,
        points: 1.5,
        questionText: 'Em hãy mô tả ý tưởng vẽ sơ đồ tư duy để tóm tắt bài học "Các thành phần của mạng máy tính". (Gợi ý: Chủ đề chính là gì? Các nhánh chính là gì?)',
        sampleAnswer: 'Chủ đề chính (giữa): Mạng máy tính. Nhánh 1: Thiết bị đầu cuối (Máy tính, điện thoại, máy in). Nhánh 2: Thiết bị kết nối (Router, Switch, Dây cáp). Nhánh 3: Phần mềm mạng. Nhánh 4: Lợi ích (Chia sẻ, kết nối).'
      },
      {
        id: 'ch5_essay2',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.5,
        questionText: 'Tại sao khi trình bày danh sách lớp gồm: Họ tên, Ngày sinh, Giới tính, Địa chỉ... người ta thường dùng Bảng (Table) thay vì viết thành các đoạn văn?',
        sampleAnswer: 'Dùng bảng giúp thông tin được sắp xếp thẳng hàng, rõ ràng, dễ so sánh và tra cứu. Nếu viết đoạn văn, các thông tin sẽ bị lẫn lộn, khó nhìn và khó tìm kiếm thông tin của một người cụ thể.'
      }
    ]
  },

  'ch6': {
    id: 'exam_ch6',
    chapterId: 'ch6',
    title: 'Kiểm tra cuối Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính',
    durationMinutes: 45,
    questions: [
      // MCQ
      { id: 'ch6_q1', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Thuật toán là gì?', options: ['Một bài toán khó', 'Dãy các chỉ dẫn từng bước để giải quyết vấn đề', 'Một phần mềm máy tính', 'Một thiết bị phần cứng'], correctAnswer: 1 },
      { id: 'ch6_q2', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Input của thuật toán làm món trứng luộc là gì?', options: ['Trứng chín', 'Trứng sống, nước, nồi, bếp', 'Ăn trứng', 'Rửa nồi'], correctAnswer: 1 },
      { id: 'ch6_q3', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Trong sơ đồ khối, hình thoi biểu diễn thao tác gì?', options: ['Bắt đầu', 'Kết thúc', 'Kiểm tra điều kiện', 'Tính toán'], correctAnswer: 2 },
      { id: 'ch6_q4', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Cấu trúc rẽ nhánh dùng từ khóa nào?', options: ['Lặp lại', 'Nếu ... thì ...', 'Bắt đầu', 'Kết thúc'], correctAnswer: 1 },
      { id: 'ch6_q5', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Trong Scratch, khối lệnh "Di chuyển 10 bước" thuộc nhóm nào?', options: ['Chuyển động', 'Hiển thị', 'Âm thanh', 'Sự kiện'], correctAnswer: 0 },
      { id: 'ch6_q6', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Nếu muốn nhân vật mèo kêu "Meow" khi được bấm vào, em dùng khối lệnh sự kiện nào?', options: ['Khi bấm vào cờ xanh', 'Khi bấm vào nhân vật này', 'Khi phím trắng được bấm', 'Khi nhận tin nhắn'], correctAnswer: 1 },
      { id: 'ch6_q7', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Cấu trúc lặp dùng để làm gì?', options: ['Thực hiện một việc 1 lần duy nhất', 'Thực hiện lặp lại một việc nhiều lần', 'Dừng chương trình', 'Kiểm tra đúng sai'], correctAnswer: 1 },
      { id: 'ch6_q8', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Hình Ovan trong sơ đồ khối dùng để?', options: ['Nhập/Xuất', 'Xử lí', 'Bắt đầu/Kết thúc', 'Điều kiện'], correctAnswer: 2 },
      { id: 'ch6_q9', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Để vẽ hình vuông, nhân vật cần lặp lại hành động "Đi thẳng, Rẽ phải 90 độ" bao nhiêu lần?', options: ['2 lần', '3 lần', '4 lần', '5 lần'], correctAnswer: 2 },
      { id: 'ch6_q10', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.COMPREHENSION, points: 0.25, questionText: 'Output của bài toán "Tính tổng hai số a và b" là gì?', options: ['Hai số a và b', 'Tổng của a và b', 'Hiệu của a và b', 'Máy tính'], correctAnswer: 1 },
      { id: 'ch6_q11', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.APPLICATION, points: 0.25, questionText: 'Câu lệnh "Nếu trời mưa thì em mặc áo mưa" là cấu trúc gì?', options: ['Tuần tự', 'Rẽ nhánh dạng thiếu', 'Rẽ nhánh dạng đủ', 'Lặp'], correctAnswer: 1 },
      { id: 'ch6_q12', type: ExamQuestionType.MULTIPLE_CHOICE, level: CognitiveLevel.KNOWLEDGE, points: 0.25, questionText: 'Chương trình máy tính là gì?', options: ['Tập hợp các lệnh viết bằng ngôn ngữ lập trình', 'Một văn bản Word', 'Một bức ảnh', 'Cái màn hình'], correctAnswer: 0 },

      // T/F Clusters
      {
        id: 'ch6_tf1',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.COMPREHENSION,
        points: 1.0,
        questionText: 'Về mô tả thuật toán:',
        subQuestions: [
          { id: 'ch6_tf1_1', text: 'Có thể mô tả bằng lời văn (liệt kê các bước).', isCorrect: true },
          { id: 'ch6_tf1_2', text: 'Sơ đồ khối giúp nhìn thấy quy trình trực quan hơn.', isCorrect: true },
          { id: 'ch6_tf1_3', text: 'Không cần xác định Input và Output.', isCorrect: false },
          { id: 'ch6_tf1_4', text: 'Thứ tự các bước có thể đảo lộn tùy ý.', isCorrect: false },
        ]
      },
      {
        id: 'ch6_tf2',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.APPLICATION,
        points: 1.0,
        questionText: 'Trong phần mềm Scratch:',
        subQuestions: [
          { id: 'ch6_tf2_1', text: 'Sân khấu là nơi nhân vật biểu diễn.', isCorrect: true },
          { id: 'ch6_tf2_2', text: 'Chỉ có sẵn 1 nhân vật mèo, không thể thêm nhân vật khác.', isCorrect: false },
          { id: 'ch6_tf2_3', text: 'Lập trình bằng cách kéo thả các khối lệnh.', isCorrect: true },
          { id: 'ch6_tf2_4', text: 'Khối lệnh "Nói Xin chào" thuộc nhóm Âm thanh.', isCorrect: false }, // Nhóm Hiển thị
        ]
      },
      {
        id: 'ch6_tf3',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.KNOWLEDGE,
        points: 1.0,
        questionText: 'Ý nghĩa các hình khối:',
        subQuestions: [
          { id: 'ch6_tf3_1', text: 'Hình chữ nhật dùng cho tính toán/xử lí.', isCorrect: true },
          { id: 'ch6_tf3_2', text: 'Hình bình hành dùng cho Bắt đầu.', isCorrect: false },
          { id: 'ch6_tf3_3', text: 'Hình thoi có 1 lối vào và 2 lối ra (Đúng/Sai).', isCorrect: true },
          { id: 'ch6_tf3_4', text: 'Mũi tên chỉ hướng đi của thuật toán.', isCorrect: true },
        ]
      },
      {
        id: 'ch6_tf4',
        type: ExamQuestionType.TRUE_FALSE,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.0,
        questionText: 'Phân tích tình huống: "Nếu đèn đỏ thì dừng lại, ngược lại thì đi tiếp":',
        subQuestions: [
          { id: 'ch6_tf4_1', text: 'Đây là cấu trúc tuần tự.', isCorrect: false },
          { id: 'ch6_tf4_2', text: 'Điều kiện kiểm tra là "Đèn đỏ".', isCorrect: true },
          { id: 'ch6_tf4_3', text: 'Đây là cấu trúc rẽ nhánh dạng đủ.', isCorrect: true },
          { id: 'ch6_tf4_4', text: 'Không có hành động nào được thực hiện.', isCorrect: false },
        ]
      },

      // Essay
      {
        id: 'ch6_essay1',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.APPLICATION,
        points: 1.5,
        questionText: 'Em hãy viết thuật toán (liệt kê các bước) để đánh răng buổi sáng.',
        sampleAnswer: 'B1: Lấy bàn chải và kem đánh răng. B2: Cho kem lên bàn chải. B3: Lấy nước súc miệng. B4: Chải răng kỹ các mặt. B5: Súc miệng sạch bằng nước. B6: Rửa sạch bàn chải và cất về chỗ cũ.'
      },
      {
        id: 'ch6_essay2',
        type: ExamQuestionType.ESSAY,
        level: CognitiveLevel.HIGH_APPLICATION,
        points: 1.5,
        questionText: 'Trong lập trình Scratch, tại sao chúng ta cần dùng vòng lặp (Repeat/Forever)? Cho ví dụ.',
        sampleAnswer: 'Vòng lặp giúp rút ngắn chương trình, không phải ghép nhiều khối lệnh giống nhau. Ví dụ: Để nhân vật đi bộ liên tục, thay vì ghép 100 khối "Di chuyển", ta chỉ cần dùng 1 khối "Liên tục" bao quanh khối "Di chuyển".'
      }
    ]
  }
};