// Chính sách quyền riêng tư và trang hỗ trợ. Đối chiếu với mã app (repo luoiv.ai.vn) ngày 3/12/2026:
// dữ liệu đi đâu xem docs/APP-STORE.md của app. Đổi hành vi gửi dữ liệu trong app thì sửa ở đây
// và nhãn App Privacy trên App Store Connect cùng lúc.

export const legal = {
  developer: "10X English Company Limited",
  // Email nhận hỗ trợ và yêu cầu xoá dữ liệu; hiện trên cả hai trang.
  email: "luoivaiii@gmail.com",
  updated: { vi: "3 tháng 12, 2026", en: "December 3, 2026" },
};

export type LegalSection = { h: string; p?: string[]; ul?: string[] };
export type LegalDoc = { title: string; lead: string; sections: LegalSection[] };

export const privacy: { vi: LegalDoc; en: LegalDoc } = {
  vi: {
    title: "Chính sách quyền riêng tư",
    lead:
      "Lười không có máy chủ riêng, không có tài khoản Lười, không quảng cáo, không công cụ phân tích và không theo dõi bạn giữa các app hay trang web. Phần lớn dữ liệu của bạn không bao giờ tới tay chúng tôi.",
    sections: [
      {
        h: "Dữ liệu nằm trên máy và trong iCloud của bạn",
        p: [
          "Ghi chú, việc cần làm, lịch, nhắc nhở, báo thức, bill, sổ quán, mã QR, sticker, bản ghi và bản chép lời cuộc họp, lịch sử clipboard (Mac) và cài đặt được lưu trên thiết bị của bạn.",
          "Nếu bạn bật iCloud cho Lười, dữ liệu này đồng bộ qua kho riêng (CloudKit private database) trong tài khoản iCloud của bạn. Chúng tôi không đọc được kho này.",
          "Ghi chú bị khoá được mã hoá AES-GCM; khoá nằm trong iCloud Keychain và mở bằng Face ID, Touch ID hoặc mật mã thiết bị. Khoá API bạn nhập cho tính năng tuỳ chọn cũng nằm trong iCloud Keychain.",
          "Đọc chữ trong ảnh, đọc mã QR, xoá nền ảnh và nhận dạng giọng nói (chế độ Trên máy) chạy ngay trên thiết bị, không gửi ảnh hay âm thanh đi đâu.",
        ],
      },
      {
        h: "Dữ liệu chúng tôi nhận: chỉ từ Chợ sticker",
        p: [
          "Chợ sticker là nơi duy nhất dữ liệu tới tay chúng tôi, và chỉ khi bạn chủ động gửi. Dữ liệu được lưu trong kho công khai (CloudKit public database) của app trên iCloud.",
        ],
        ul: [
          "Khi bạn gửi một gói để duyệt: tên gói, tên tác giả bạn nhập, ghi chú, thẻ, các ảnh sticker, và mã người dùng ẩn danh mà iCloud cấp riêng cho Lười (không phải Apple ID hay email của bạn). Chúng tôi dùng chúng để duyệt gói; gói được duyệt hiện công khai cho mọi người dùng Lười kèm tên tác giả.",
          "Khi bạn báo cáo một gói: gói bị báo cáo, lý do và mô tả bạn viết. Chúng tôi dùng chúng để xử lý vi phạm, gỡ gói và cấm người đăng khi cần.",
          "Bạn rút được gói đang chờ duyệt và yêu cầu gỡ gói đã đăng ngay trong app, hoặc gửi email cho chúng tôi. Gói và báo cáo được lưu tới khi gói bị gỡ hoặc báo cáo xử lý xong.",
        ],
      },
      {
        h: "Dịch vụ của Apple",
        ul: [
          "iCloud (CloudKit, iCloud Keychain): đồng bộ và lưu khoá, theo chính sách quyền riêng tư của Apple.",
          "Apple Maps: khi bạn tìm quán gần, vị trí hiện tại và từ khoá được gửi tới Apple để tìm địa điểm. Vị trí không được lưu hay gửi cho chúng tôi.",
          "Thông báo và Live Activity do hệ điều hành xử lý trên thiết bị.",
        ],
      },
      {
        h: "Dịch vụ bên thứ ba bạn tự bật",
        p: ["Những dịch vụ sau tắt sẵn. Dữ liệu đi thẳng từ thiết bị của bạn tới dịch vụ, không qua chúng tôi, và được xử lý theo chính sách của dịch vụ đó."],
        ul: [
          "Soniox: khi bạn chọn nhận dạng giọng nói bằng Soniox và nhập khoá API của bạn, âm thanh cuộc họp được gửi tới Soniox để chuyển thành chữ.",
          "Anthropic (Claude): khi bạn bấm Tóm tắt bằng Claude với khoá API của bạn, bản chép lời cuộc họp được gửi tới Anthropic.",
          "Tài khoản AI (Mac): khi bạn dùng công cụ này cho Claude Code hoặc Codex đã đăng nhập trên Mac, Lười dùng thông tin đăng nhập có sẵn trên máy để hỏi Anthropic hoặc OpenAI mức sử dụng và làm mới đăng nhập.",
          "Google Maps: chỉ được mở khi bạn bấm chỉ đường tới một quán; Lười không gửi gì tới Google.",
        ],
      },
      {
        h: "Điều khiển Mac và chuyển file",
        p: [
          "Thao tác điều khiển, hình màn hình, clipboard và file đi thẳng giữa các thiết bị bạn đã ghép, mã hoá đầu cuối. Khi bạn tự cấu hình máy chủ trung gian (relay) của mình để dùng khác mạng, dữ liệu đi qua máy chủ đó ở dạng đã mã hoá. Lười không có máy chủ trung gian của riêng mình.",
        ],
      },
      {
        h: "Quyền truy cập",
        p: ["Lười chỉ xin quyền khi bạn dùng tính năng cần nó, và bạn tắt được bất cứ lúc nào trong Cài đặt của thiết bị."],
        ul: [
          "Camera: chụp menu quán, chụp ảnh làm sticker, quét mã ghép nối với Mac.",
          "Micrô và Nhận dạng giọng nói: ghi cuộc họp và chuyển thành chữ.",
          "Vị trí (khi dùng app): gợi ý quán gần và lưu vị trí quán.",
          "Mạng nội bộ: tìm và điều khiển Mac của bạn.",
          "Ảnh (chỉ thêm): lưu ảnh bạn đã chỉnh thành ảnh mới.",
          "Face ID / Touch ID: mở ghi chú khoá và khoá app.",
          "Mac: Ghi màn hình (chụp, quay màn hình, xem màn hình Mac trên iPhone, thu âm thanh cuộc họp trực tuyến); Trợ năng và Theo dõi đầu vào (gõ tắt và điều khiển từ xa); Truy cập toàn bộ ổ đĩa (tuỳ chọn, để Dọn dẹp quét được nhiều hơn).",
        ],
      },
      {
        h: "Lưu giữ và xoá dữ liệu",
        ul: [
          "Xoá một mục trong app thì mục đó bị xoá trên thiết bị và trong iCloud của bạn.",
          "Xoá app sẽ xoá dữ liệu trên thiết bị. Dữ liệu iCloud xoá trong Cài đặt › [tên bạn] › iCloud › Quản lý dung lượng › Lười.",
          "Muốn xoá gói sticker hay báo cáo bạn đã gửi, dùng nút trong app hoặc email cho chúng tôi; chúng tôi xử lý trong 30 ngày.",
        ],
      },
      {
        h: "Trẻ em",
        p: ["Lười không nhắm tới trẻ em dưới 13 tuổi và không cố ý thu thập dữ liệu của trẻ."],
      },
      {
        h: "Thay đổi chính sách",
        p: ["Khi chính sách thay đổi, chúng tôi cập nhật trang này và ngày cập nhật ở đầu trang."],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    lead:
      "Lười has no server of its own, no Lười account, no ads, no analytics and no tracking across apps or websites. Most of your data never reaches us.",
    sections: [
      {
        h: "Your data stays on your devices and in your iCloud",
        p: [
          "Notes, tasks, calendar, reminders, alarms, bills, saved places, QR codes, stickers, meeting recordings and transcripts, clipboard history (Mac) and settings are stored on your device.",
          "If you turn on iCloud for Lười, this data syncs through a private CloudKit database in your own iCloud account. We cannot read it.",
          "Locked notes are encrypted with AES-GCM; the key is kept in iCloud Keychain and unlocked with Face ID, Touch ID or your passcode. API keys you enter for optional features are also kept in iCloud Keychain.",
          "Reading text in pictures, reading QR codes, removing backgrounds and on-device speech recognition run on the device; no picture or audio is sent anywhere.",
        ],
      },
      {
        h: "Data we receive: only from the sticker market",
        p: ["The sticker market is the only place where data reaches us, and only when you send it. It is stored in the app's public CloudKit database."],
        ul: [
          "When you submit a pack for review: the pack name, the author name you enter, its note, tags, the sticker images, and the anonymous user ID iCloud issues to Lười (not your Apple ID or email). We use them to review the pack; approved packs are shown to all Lười users with the author name.",
          "When you report a pack: the pack, the reason and the description you write. We use them to handle violations, remove packs and ban authors when needed.",
          "You can withdraw a pending pack and ask for a published pack to be removed in the app, or email us. Packs and reports are kept until the pack is removed or the report is resolved.",
        ],
      },
      {
        h: "Apple services",
        ul: [
          "iCloud (CloudKit, iCloud Keychain): sync and key storage, under Apple's privacy policy.",
          "Apple Maps: when you look for nearby places, your current location and search terms are sent to Apple to find places. Your location is not stored or sent to us.",
          "Notifications and Live Activities are handled by the operating system on the device.",
        ],
      },
      {
        h: "Third-party services you turn on",
        p: ["These are off by default. Data goes straight from your device to the service, not through us, and is handled under that service's policy."],
        ul: [
          "Soniox: if you choose Soniox speech recognition and enter your API key, meeting audio is sent to Soniox for transcription.",
          "Anthropic (Claude): if you tap Summarize with Claude with your API key, the meeting transcript is sent to Anthropic.",
          "AI accounts (Mac): when you use this tool for Claude Code or Codex already signed in on the Mac, Lười uses the existing sign-in on the Mac to ask Anthropic or OpenAI for usage and to refresh the sign-in.",
          "Google Maps: opened only when you ask for directions to a place; Lười sends nothing to Google.",
        ],
      },
      {
        h: "Mac remote control and file transfer",
        p: [
          "Input, screen images, clipboard and files travel directly between your paired devices, end-to-end encrypted. If you set up your own relay server to connect from another network, data passes through it encrypted. Lười runs no relay of its own.",
        ],
      },
      {
        h: "Permissions",
        p: ["Lười asks for a permission only when you use a feature that needs it, and you can turn it off at any time in your device's Settings."],
        ul: [
          "Camera: photograph menus, take photos for stickers, scan the pairing code shown by your Mac.",
          "Microphone and Speech Recognition: record meetings and turn them into text.",
          "Location (while using the app): suggest nearby places and save where a place is.",
          "Local Network: find and control your Mac.",
          "Photos (add only): save edited pictures as new photos.",
          "Face ID / Touch ID: open locked notes and the app lock.",
          "Mac: Screen Recording (capture, record, view the Mac on your iPhone, capture audio of online meetings); Accessibility and Input Monitoring (text shortcuts and remote control); Full Disk Access (optional, so Clean Up can scan more).",
        ],
      },
      {
        h: "Retention and deletion",
        ul: [
          "Deleting an item in the app deletes it on the device and in your iCloud.",
          "Deleting the app deletes its data on the device. Remove iCloud data in Settings › [your name] › iCloud › Manage Storage › Lười.",
          "To delete a sticker pack or report you sent, use the button in the app or email us; we handle requests within 30 days.",
        ],
      },
      { h: "Children", p: ["Lười is not directed at children under 13 and does not knowingly collect their data."] },
      { h: "Changes", p: ["When this policy changes we update this page and the date at the top."] },
    ],
  },
};

export const support: { vi: LegalDoc; en: LegalDoc } = {
  vi: {
    title: "Hỗ trợ",
    lead: "Gặp lỗi, cần hướng dẫn hay muốn góp ý, hãy email cho chúng tôi. Chúng tôi trả lời trong 2 ngày làm việc.",
    sections: [
      {
        h: "Câu hỏi thường gặp",
        ul: [
          "Đồng bộ giữa iPhone và Mac: đăng nhập cùng Apple ID và bật iCloud cho Lười trên cả hai máy.",
          "Tài khoản: Lười không có tài khoản riêng; Apple ID của bạn là đủ.",
          "Ghi chú đã khoá: mở bằng Face ID, Touch ID hoặc mật mã thiết bị. Ghi chú khoá trên máy này mở được trên máy khác cùng iCloud Keychain.",
          "Ghép iPhone với Mac: trên Mac mở Công cụ › Điều khiển từ xa, rồi dùng iPhone quét mã QR hiện ra. Hai máy cần cùng mạng Wi-Fi.",
          "Xoá dữ liệu mẫu: trên iPhone vào Cài đặt › Khác › Dữ liệu mẫu; trên Mac vào Cài đặt › Đồng bộ › Dữ liệu mẫu.",
        ],
      },
      {
        h: "Quy định của Chợ sticker",
        p: [
          "Chỉ đăng sticker bạn tự làm hoặc có quyền chia sẻ. Không đăng nội dung tình dục, bạo lực, thù ghét, quấy rối, lừa đảo, hay ảnh người thật khi chưa được họ đồng ý. Mọi gói được duyệt trước khi hiện. Gói vi phạm bị gỡ và người đăng có thể bị cấm.",
          "Báo cáo một gói bằng nút báo cáo trong trang của gói, hoặc email cho chúng tôi. Báo cáo được xem xét trong 24 giờ.",
        ],
      },
    ],
  },
  en: {
    title: "Support",
    lead: "Found a bug, need help or have feedback? Email us. We reply within 2 business days.",
    sections: [
      {
        h: "Frequently asked",
        ul: [
          "Sync between iPhone and Mac: sign in with the same Apple ID and turn on iCloud for Lười on both.",
          "Account: Lười has no account of its own; your Apple ID is enough.",
          "Locked notes open with Face ID, Touch ID or your passcode, and on your other devices that share iCloud Keychain.",
          "Pair iPhone and Mac: on the Mac open Tools › Remote control, then scan the QR code with the iPhone. Both must be on the same Wi-Fi.",
          "Remove sample data: on iPhone, Settings › More › Sample data; on Mac, Settings › Sync › Sample data.",
        ],
      },
      {
        h: "Sticker market rules",
        p: [
          "Only publish stickers you made or have the right to share. No sexual content, violence, hate, harassment, scams, or photos of real people without their consent. Every pack is reviewed before it is shown. Packs that break the rules are removed and their authors can be banned.",
          "Report a pack with the report button on its page, or email us. Reports are reviewed within 24 hours.",
        ],
      },
    ],
  },
};
