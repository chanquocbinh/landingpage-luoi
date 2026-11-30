// Toàn bộ chữ trên trang. Tên và mô tả công cụ chép từ Luoi/Screens/Tools/Tools.xcstrings,
// máy chạy được lấy từ `platforms` trong <Tên>Module.swift; câu chữ lõi bám Shared/Localizable.xcstrings.
// Khi app thêm hoặc bỏ công cụ, sửa `tools.groups` ở đây cho khớp.

export const links = {
  ios: process.env.NEXT_PUBLIC_APPSTORE_URL ?? "",
  mac: process.env.NEXT_PUBLIC_MAC_URL ?? "",
};

export type Platform = "both" | "ios" | "mac";

export type Tool = { id: string; name: string; sub: string; on: Platform };

export const site = {
  meta: {
    title: "Lười: ghi chú, việc cần làm và 24 công cụ cho iPhone và Mac",
    description:
      "Lười gom việc hôm nay, ghi chú, lịch âm dương và 24 công cụ (chụp màn hình, PDF, ghi cuộc họp, điều khiển Mac từ iPhone, dọn dẹp máy) vào một app. Đồng bộ qua iCloud, không có máy chủ riêng.",
  },

  nav: [
    { href: "#loi", label: "Hôm nay" },
    { href: "#cong-cu", label: "Công cụ" },
    { href: "#ket-noi", label: "Điều khiển Mac" },
    { href: "#rieng-tu", label: "Riêng tư" },
  ],

  hero: {
    eyebrow: "Lười",
    title: "Ghi chú, việc cần làm và 24 công cụ cho iPhone và Mac",
    lead:
      "Việc hôm nay, ghi chú và lịch ở một chỗ. Bên cạnh là những công cụ bạn vẫn phải mở app khác: chụp màn hình, ký PDF, ghi cuộc họp, điều khiển Mac từ iPhone.",
    facts: ["iOS 17 trở lên", "macOS 14 trở lên", "Đồng bộ qua iCloud"],
  },

  core: {
    title: "Việc, ghi chú và lịch trong một cửa sổ.",
    sub: "Mở app là thấy hôm nay còn gì. Trên Mac, ⌃⌥N ghi một việc từ bất kỳ app nào.",
    tasks: {
      title: "Gắn tag cho việc",
      body: "Một việc mang nhiều tag, lọc theo Công việc hay Cá nhân. Gõ “Mua sữa mai !cao” là ra hạn ngày mai, ưu tiên cao.",
    },
    locked: {
      title: "Khoá ghi chú bằng Face ID",
      body: "Nội dung mã hoá AES-GCM, mở bằng Face ID trên iPhone, Touch ID trên Mac. Khoá được cả app.",
    },
    lunar: {
      title: "Lịch âm cạnh lịch dương",
      body: "Ngày âm dưới mỗi ô lịch. Ngày giỗ tính theo âm lịch, nhắc trước một tuần và một ngày.",
    },
    alarm: {
      title: "Báo thức kêu cả khi để im lặng",
      body: "Đổ chuông toàn màn hình, kể cả khi máy đang bật Tập trung.",
    },
  },

  tools: {
    title: "24 công cụ, một tab Công cụ.",
    sub: "Ghim bốn công cụ hay dùng lên đầu. Trên Mac, mỗi công cụ ghim có phím ⌘5 đến ⌘8.",
    filters: [
      { id: "all", label: "Tất cả" },
      { id: "ios", label: "Có trên iPhone" },
      { id: "mac", label: "Có trên Mac" },
    ],
    platformLabel: { both: "iPhone · Mac", ios: "iPhone", mac: "Mac" } as Record<Platform, string>,
    groups: [
      {
        id: "anh-pdf",
        name: "Ảnh, video và PDF",
        items: [
          { id: "sticker", name: "Sticker", sub: "Kho, tạo sticker, meme và chợ sticker", on: "both" },
          { id: "edit", name: "Chỉnh ảnh", sub: "Mũi tên, khung, chữ, tô sáng, làm mờ", on: "both" },
          { id: "batch", name: "Nén và đổi định dạng", sub: "Đổi cỡ, nén, đóng dấu nhiều ảnh một lúc", on: "both" },
          { id: "text", name: "Lấy chữ từ ảnh", sub: "Đọc chữ trong ảnh, ngay trên máy", on: "both" },
          { id: "cutout", name: "Xoá nền", sub: "Tách chủ thể khỏi nền, ra nền trong suốt", on: "both" },
          { id: "video", name: "Video", sub: "Cắt, nén, tách âm thanh, xuất GIF", on: "both" },
          { id: "capture", name: "Chụp màn hình", sub: "Chọn vùng hoặc cửa sổ, chú thích rồi chép", on: "mac" },
          { id: "record", name: "Quay màn hình", sub: "Quay màn hình hoặc một cửa sổ ra MP4, có tiếng", on: "mac" },
          { id: "pdf", name: "Xem và sửa PDF", sub: "Xem, ký, sắp trang, ghi chú lên PDF", on: "mac" },
          { id: "pdfbatch", name: "Gộp, tách, nén PDF", sub: "Gộp, tách, nén, đổi PDF và ảnh", on: "mac" },
          { id: "convert", name: "Chuyển đổi tài liệu", sub: "Word sang PDF, PDF sang Word, ngay trên máy", on: "mac" },
        ],
      },
      {
        id: "go-chu",
        name: "Gõ chữ và giọng nói",
        items: [
          { id: "snippets", name: "Gõ tắt", sub: "Gõ /tdtd để ra cả câu", on: "both" },
          { id: "meeting", name: "Ghi cuộc họp", sub: "Ghi âm cuộc họp, chuyển lời nói thành chữ trực tiếp", on: "both" },
          { id: "clipboard", name: "Clipboard", sub: "Mọi thứ đã sao chép, ⌃⌥V để dán lại", on: "mac" },
        ],
      },
      {
        id: "ket-noi",
        name: "Kết nối",
        items: [
          { id: "remote", name: "Điều khiển từ xa", sub: "iPhone làm trackpad cho Mac, Mac điều khiển Mac khác", on: "both" },
          { id: "transfer", name: "Gửi file", sub: "Ảnh, video, tệp sang Mac và ngược lại", on: "both" },
          { id: "accounts", name: "Tài khoản AI", sub: "Claude Code, Codex: chuyển tài khoản nhanh", on: "mac" },
        ],
      },
      {
        id: "tien",
        name: "Tiền và ăn uống",
        items: [
          { id: "qr", name: "QR nhận tiền", sub: "QR ngân hàng trên widget và màn hình khoá", on: "both" },
          { id: "bill", name: "Chia bill", sub: "Chia đều, theo món, QR riêng từng người", on: "both" },
          { id: "food", name: "Hôm nay ăn gì?", sub: "Gợi ý từ sổ quán, không trùng món vừa ăn", on: "ios" },
        ],
      },
      {
        id: "may-mac",
        name: "Máy Mac",
        items: [
          { id: "cleaner", name: "Dọn dẹp máy", sub: "Dọn rác, tệp lớn, gỡ ứng dụng, quản lý ổ rời", on: "mac" },
          { id: "island", name: "Đảo nổi", sub: "Việc đang diễn ra, tab và lối tắt trên notch", on: "mac" },
          { id: "bookmarks", name: "Lối tắt file", sub: "File và thư mục hay mở", on: "mac" },
          { id: "monitor", name: "Giám sát máy", sub: "Tiến trình, CPU, bộ nhớ, nhiệt độ và mục chạy nền", on: "mac" },
        ],
      },
    ] as { id: string; name: string; items: Tool[] }[],
  },

  media: {
    title: "Chụp màn hình, chú thích và ký PDF ngay trên máy.",
    sub: "⌃⌥A chụp một vùng, vẽ mũi tên, làm mờ số tài khoản rồi dán. Ảnh không rời khỏi máy.",
    capture: { title: "Chụp và chú thích", body: "Mũi tên, khung, chữ, tô sáng và làm mờ. ⌃⌥R quay màn hình ra MP4." },
    cutout: { title: "Xoá nền", body: "Tách người hoặc đồ vật ra nền trong suốt." },
    text: { title: "Lấy chữ từ ảnh", body: "⌃⌥T chọn vùng màn hình, chữ vào clipboard." },
    pdf: { title: "Ký và sắp trang PDF", body: "Ký tên, gộp, tách, Word sang PDF." },
    sticker: { title: "Sticker và meme", body: "Tạo từ ảnh, dùng trong iMessage." },
  },

  work: {
    title: "Clipboard và ghi cuộc họp.",
    sub: "Hai công cụ cho người làm việc cả ngày trên máy. Ghi cuộc họp có cả trên iPhone.",
    clip: { title: "Dán lại thứ đã chép", body: "⌃⌥V mở danh sách chữ, ảnh và file đã sao chép, lọc theo loại." },
    meeting: {
      title: "Lời nói thành chữ khi đang họp",
      body: "Ghi micro và âm thanh Zoom, Meet. Chạy trên máy với macOS 26 và iOS 26, hoặc qua Soniox với khoá của bạn.",
    },
  },

  connect: {
    title: "Điều khiển Mac từ iPhone.",
    sub: "iPhone thành trackpad và bàn phím, xem màn hình Mac, gửi file hai chiều. Ghép một lần bằng mã QR.",
    points: [
      { title: "Mã hoá đầu-cuối", body: "Chỉ thiết bị đã ghép mới điều khiển được. Mac giới hạn được quyền cho từng máy." },
      { title: "Cùng Wi-Fi hoặc khác mạng", body: "Khác mạng thì đi qua máy chủ trung gian của riêng bạn. Máy chủ chỉ thấy dữ liệu đã mã hoá." },
      { title: "Gõ được tiếng Việt", body: "Chữ gõ trên iPhone hiện đúng dấu trên Mac." },
    ],
  },

  money: {
    title: "QR nhận tiền, chia bill và sổ quán.",
    sub: "Những việc nhỏ sau bữa trưa, làm ngay trên iPhone.",
    qr: { title: "Đưa QR từ màn hình khoá", body: "Nhập ảnh VietQR từ app ngân hàng, Lười đọc ngay trên máy." },
    bill: { title: "Chia bill theo món", body: "Chia đều hoặc theo món, mỗi người một mã QR để chuyển khoản." },
    food: { title: "Hôm nay ăn gì?", body: "Bốc từ sổ quán, không trùng món vừa ăn, xem quán gần trên bản đồ." },
  },

  mac: {
    title: "Dọn dẹp máy, đảo nổi và tài khoản AI.",
    sub: "Ba công cụ chỉ có trên bản Mac, cho người ở cạnh máy tính cả ngày.",
    cleaner: {
      title: "Dọn dẹp máy",
      body: "Cache, rác lập trình, bộ cài cũ, tệp lớn lâu không mở. Gỡ ứng dụng kèm dữ liệu của nó, quản lý ổ rời.",
    },
    island: { title: "Đảo nổi trên notch", body: "Thời gian ghi họp, phần trăm gửi file, lối tắt. ⌃⌥I mở đảo." },
    ai: { title: "Chuyển tài khoản Claude Code và Codex", body: "Xem mức dùng 5 giờ và hằng tuần, bấm Chuyển là đổi." },
  },

  widget: {
    title: "Widget cho màn hình chính và màn hình khoá.",
    sub: "11 bộ màu có sẵn, hoặc tự pha màu nền, font tiêu đề và bo góc trong Tuỳ biến widget.",
    lock: "Màn hình khoá: việc hôm nay, sự kiện sắp tới, nhắc nhở.",
    control: "Trung tâm điều khiển (iOS 18): việc nhanh, QR nhận tiền, ghi cuộc họp.",
  },

  privacy: {
    title: "Dữ liệu ở trên máy và trong iCloud của bạn.",
    sub: "Lười không có máy chủ riêng và không có tài khoản Lười. Apple ID của bạn là đủ.",
    items: [
      { title: "Đồng bộ qua CloudKit", body: "Ghi chú, việc, lịch đi giữa iPhone và Mac bằng iCloud của chính bạn." },
      { title: "Khoá ghi chú và khoá app", body: "AES-GCM, khoá nằm trong iCloud Keychain, mở bằng Face ID hoặc Touch ID." },
      { title: "Đọc ảnh ngay trên máy", body: "QR ngân hàng, chữ trong ảnh và xoá nền không gửi ảnh đi đâu." },
    ],
    faq: [
      {
        q: "Lười có bản Windows hoặc Android không?",
        a: "Chưa. Lười dành cho iPhone (iOS 17 trở lên) và Mac (macOS 14 trở lên).",
      },
      {
        q: "Khác mạng thì điều khiển Mac được không?",
        a: "Được, khi bạn dựng máy chủ trung gian của riêng mình. Mac tự nối ra máy chủ đó, ở nhà không phải mở cổng nào.",
      },
      {
        q: "Ghi cuộc họp có gửi giọng nói lên mạng không?",
        a: "Với bộ nhận dạng Trên máy thì không. Chọn Soniox thì âm thanh đi qua Soniox bằng khoá của bạn.",
      },
    ],
  },

  icons: {
    title: "Chín icon theo mùa cho màn hình chính.",
    list: [
      { id: "blue", name: "Xanh" },
      { id: "ink", name: "Mực" },
      { id: "milk", name: "Sữa" },
      { id: "sky", name: "Trời" },
      { id: "spring", name: "Xuân" },
      { id: "summer", name: "Hạ" },
      { id: "autumn", name: "Thu" },
      { id: "winter", name: "Đông" },
      { id: "tet", name: "Tết" },
    ],
  },

  close: {
    line: "Lười có kế hoạch, không phải lười suông.",
    sub: "Lười sắp có trên App Store cho iPhone và Mac.",
  },

  cta: {
    ios: "Tải cho iPhone",
    mac: "Tải cho Mac",
    soon: "Sắp ra mắt",
    nav: "Tải Lười",
  },
} as const;
