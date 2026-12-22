export interface TunnelLook {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  lookTag: string;
  quote: string;
  description: string;
  image: string;
  secondaryImage: string;
  pieces: string[];
  paletteNote: string;
}

export interface MaterialChapter {
  id: string;
  name: string;
  headline: string;
  lead: string;
  detail: string;
  image: string;
  proofImage?: string;
  proofCaption?: string;
  tone: "dark" | "stone";
}

export interface StyleVersion {
  id: string;
  occasion: string;
  title: string;
  description: string;
  formula: string;
  image: string;
}

export const TUNNEL_LOOKS: TunnelLook[] = [
  {
    id: "office-chic",
    title: "Office Chic",
    shortTitle: "Office Chic",
    category: "Thanh lịch công sở",
    lookTag: "Phối lớp tinh tế",
    quote: "Ai nói trang phục công sở mùa đông phải gắn liền với những gam màu trầm và cách phối đồ cứng nhắc?",
    description:
      "Áo len Woolmark tông sáng phối cùng áo khoác dạ dáng ngắn và chân váy chữ A mang lại vẻ ngoài chỉn chu mà vẫn nhẹ nhàng suốt cả ngày làm việc.",
    image: "/images/office-chic-news.jpg",
    secondaryImage: "/images/office-chic-cafe.jpg",
    pieces: ["Áo len Woolmark cổ tròn", "Áo khoác dạ ngắn tông sáng", "Chân váy chữ A & bốt cổ thấp"],
    paletteNote: "Trắng đá · Nâu camel · Đen than",
  },
  {
    id: "street-style",
    title: "Street Style",
    shortTitle: "Street Style",
    category: "Năng động xuống phố",
    lookTag: "Phóng khoáng",
    quote: "Nếu bạn yêu thích sự trẻ trung và thoải mái, đừng ngần ngại thử nghiệm những cách phối đồ phóng khoáng hơn.",
    description:
      "Len kẻ ngang phom rộng kết hợp quần denim ống suông và mũ nồi tạo nhịp điệu trẻ trung, tự do cho những buổi hẹn cuối tuần.",
    image: "/images/street-stripe-knit.jpg",
    secondaryImage: "/images/street-hoodie-couple.jpg",
    pieces: ["Áo len kẻ ngang dáng rộng", "Áo giữ nhiệt Warm Plus bên trong", "Quần jeans ống đứng & sneaker"],
    paletteNote: "Xanh navy · Trắng sáng · Đỏ rượu",
  },
  {
    id: "minimal-style",
    title: "Minimal Style",
    shortTitle: "Minimal Style",
    category: "Tối giản có gu",
    lookTag: "Phom dáng chuẩn mực",
    quote: "Không cần quá nhiều màu sắc hay phụ kiện, phong cách tối giản vẫn có thể tạo nên sức hút riêng.",
    description:
      "Bảng màu đơn sắc trung tính trên nền chất liệu len mịn và áo khoác phom gọn giúp tôn lên đường nét tự nhiên mà không cần cầu kỳ.",
    image: "/images/minimal-refined-ease.jpg",
    secondaryImage: "/images/minimal-camel-couple.jpg",
    pieces: ["Váy len ôm mềm mại", "Áo khoác cardigan đồng tông", "Phụ kiện da tối giản"],
    paletteNote: "Be cát · Xám đá · Nâu hạt dẻ",
  },
  {
    id: "family-look",
    title: "Family Look",
    shortTitle: "Family Look",
    category: "Gắn kết gia đình",
    lookTag: "Ấm áp đồng điệu",
    quote: "Mùa đông sẽ thêm ý nghĩa khi cả gia đình cùng nhau tạo nên những khoảnh khắc đáng nhớ.",
    description:
      "Không cần mặc giống hệt nhau, mỗi thành viên vẫn giữ cá tính riêng qua độ dày chất liệu và phom dáng nhưng cùng chung một nhịp điệu màu sắc.",
    image: "/images/family-minimal-trio.jpg",
    secondaryImage: "/images/family-holiday-colors.jpg",
    pieces: ["Đồ nỉ gia đình mềm ấm", "Áo len đồng điệu tông xám sáng", "Áo khoác nhẹ cho bé"],
    paletteNote: "Xám đá · Trắng sữa · Đỏ lễ hội",
  },
  {
    id: "woolmark-study",
    title: "Woolmark Knit",
    shortTitle: "Woolmark",
    category: "Chất liệu len chứng nhận",
    lookTag: "Thanh lịch bền vững",
    quote: "Vẻ đẹp tinh tế từ sợi len tự nhiên, giữ ấm vừa đủ và dễ ứng dụng trong mọi hoàn cảnh.",
    description:
      "Những thiết kế len đạt chứng nhận Woolmark của CANIFA mang lại bề mặt mịn, thoáng khí và phom dáng bền đẹp qua nhiều mùa đông.",
    image: "/images/woolmark-knit-flatlay.jpg",
    secondaryImage: "/images/cert-woolmark.jpg",
    pieces: ["Len lông cừu chứng nhận Woolmark", "Cardigan dệt gân", "Áo gile len họa tiết quả trám"],
    paletteNote: "Xanh rêu · Tím khói · Trắng tự nhiên",
  },
  {
    id: "warm-plus",
    title: "Warm Plus",
    shortTitle: "Warm Plus",
    category: "Lớp giữ nhiệt linh hoạt",
    lookTag: "Layering gọn gàng",
    quote: "Thêm một lớp ấm mỏng nhẹ bên trong để mở ra thêm nhiều cách phối trang phục bên ngoài.",
    description:
      "Áo giữ nhiệt Warm Plus ôm gọn cơ thể, kết hợp linh hoạt cùng sơ mi, áo len hay áo khoác mà tổng thể vẫn thanh thoát.",
    image: "/images/layering-editorial-duo.jpg",
    secondaryImage: "/images/warmplus-inner-layer.jpg",
    pieces: ["Áo giữ nhiệt Warm Plus cổ cao", "Sơ mi hoặc áo len lớp giữa", "Áo khoác ngoài nhẹ dáng"],
    paletteNote: "Đỏ trầm · Be sáng · Đen tuyền",
  },
  {
    id: "down-jacket",
    title: "Lông vũ 100%",
    shortTitle: "Lông vũ 100%",
    category: "Chống gió ngày lạnh sâu",
    lookTag: "Nhẹ mà ấm",
    quote: "Khi nhiệt độ giảm sâu, một chiếc áo khoác lông vũ nhẹ tênh trở thành người bạn đồng hành không thể thiếu.",
    description:
      "Áo khoác và gile lông vũ 100% CANIFA giữ nhiệt tối ưu cho đường đi làm, những buổi dạo phố hay chuyến đi cuối tuần.",
    image: "/images/down-puffer-vest.jpg",
    secondaryImage: "/images/material-kids-coat.jpg",
    pieces: ["Áo gile lông vũ 100%", "Áo khoác phao siêu nhẹ", "Phối lớp cùng len mỏng"],
    paletteNote: "Trắng tuyết · Oải hương nhạt · Xám nhạt",
  },
  {
    id: "cafe-tailor",
    title: "Quiet Camel",
    shortTitle: "Quiet Camel",
    category: "Nhịp phố mùa lạnh",
    lookTag: "Sắc ấm đầu đông",
    quote: "Một chút sắc sáng ấm áp giữa phố đông đủ để đánh thức cảm hứng mặc đẹp mỗi sáng.",
    description:
      "Cách phối đơn giản giữa áo khoác sáng màu, chân váy ngắn và sơ mi cổ đức mang lại tinh thần phóng khoáng pha lẫn cổ điển.",
    image: "/images/office-chic-cafe.jpg",
    secondaryImage: "/images/mix-shirt-layering.jpg",
    pieces: ["Áo khoác dạ sáng", "Áo len cổ lọ mỏng", "Chân váy đồng màu"],
    paletteNote: "Đá sáng · Nâu gỗ · Đen nhám",
  },
  {
    id: "holiday-warmth",
    title: "Sắc màu mùa lễ",
    shortTitle: "Sắc mùa lễ",
    category: "Tủ đồ cuối năm",
    lookTag: "Đổi mới gam màu",
    quote: "Đừng ngại thử một gam màu mới hay cách phối bạn chưa từng nghĩ tới trong mùa đông này.",
    description:
      "Điểm xuyết sắc đỏ trầm trên nền sáng và navy tạo nên nguồn năng lượng rạng rỡ cho những ngày cuối năm se lạnh.",
    image: "/images/family-holiday-colors.jpg",
    secondaryImage: "/images/mix-match-flatlay.jpg",
    pieces: ["Áo len đỏ nổi bật", "Áo khoác dáng dài trung tính", "Chân váy xếp ly tối màu"],
    paletteNote: "Đỏ lễ hội · Trắng đá · Xanh đậm",
  },
];

export const MATERIAL_CHAPTERS: MaterialChapter[] = [
  {
    id: "woolmark",
    name: "Woolmark",
    headline: "Len chứng nhận Woolmark",
    lead: "Một chiếc áo len luôn là món đồ khó thiếu trong tủ quần áo mùa đông. Không chỉ mang lại cảm giác ấm áp, len còn dễ dàng kết hợp từ phong cách công sở chỉn chu đến những outfit dạo phố nhẹ nhàng.",
    detail:
      "Những sản phẩm sử dụng len được chứng nhận Woolmark là lựa chọn dành cho người yêu vẻ đẹp tinh tế, dễ ứng dụng. Chỉ cần kết hợp cùng quần âu, chân váy hay chiếc áo khoác phù hợp, bạn đã có diện mạo mới mẻ mà không cần chi tiết cầu kỳ.",
    image: "/images/woolmark-knit-flatlay.jpg",
    proofImage: "/images/cert-woolmark.jpg",
    proofCaption: "CANIFA là thương hiệu thời trang đầu tiên tại Việt Nam nhận chứng chỉ Woolmark.",
    tone: "dark",
  },
  {
    id: "warm-plus",
    name: "Warm Plus",
    headline: "Lớp giữ nhiệt Warm Plus",
    lead: "Đừng để những ngày lạnh khiến bạn phải bó hẹp lựa chọn trang phục. Áo giữ nhiệt Warm Plus trở thành lớp áo bên trong, kết hợp mượt mà cùng sơ mi, áo len hoặc áo khoác bên ngoài.",
    detail:
      "Đây là giải pháp giúp bạn linh hoạt hơn khi phối nhiều lớp trang phục, giữ cơ thể ấm áp mà tổng thể vẫn gọn gàng, thanh thoát trong từng chuyển động.",
    image: "/images/layering-editorial-duo.jpg",
    proofImage: "/images/warmplus-inner-layer.jpg",
    proofCaption: "Phối lớp linh hoạt với áo giữ nhiệt Warm Plus bên trong.",
    tone: "stone",
  },
  {
    id: "long-vu",
    name: "Lông vũ 100%",
    headline: "Áo khoác lông vũ 100%",
    lead: "Khi nhiệt độ giảm sâu, một chiếc áo khoác phù hợp sẽ trở thành người bạn đồng hành không thể thiếu cho mọi hoạt động thường ngày.",
    detail:
      "Các sản phẩm áo khoác lông vũ 100% của CANIFA mang lại độ ấm nhẹ tênh. Dù trên đường đi làm, trong những buổi dạo phố hay chuyến đi cuối tuần, chiếc áo khoác vẫn giúp hoàn thiện trang phục và tạo dấu ấn riêng.",
    image: "/images/down-puffer-vest.jpg",
    proofImage: "/images/store-rack-coats.jpg",
    proofCaption: "Thiết kế áo khoác và gile lông vũ nhẹ ấm tại cửa hàng CANIFA.",
    tone: "dark",
  },
  {
    id: "do-ni-gia-dinh",
    name: "Đồ nỉ gia đình",
    headline: "Đồ nỉ gắn kết gia đình",
    lead: "Mùa đông còn là khoảng thời gian dành cho những buổi đi chơi, chuyến du lịch ngắn ngày hay khoảnh khắc cả gia đình cùng quây quần.",
    detail:
      "Những bộ đồ nỉ gia đình đặt sự thoải mái và tính đồng điệu lên hàng đầu. Không cần mặc giống hệt nhau, mỗi thành viên vẫn giữ cá tính riêng nhưng cùng chia sẻ tinh thần gắn kết.",
    image: "/images/family-minimal-trio.jpg",
    proofImage: "/images/material-fleece-detail.jpg",
    proofCaption: "Bề mặt chất liệu nỉ mềm ấm, giữ form thoải mái cho cả gia đình.",
    tone: "stone",
  },
];

export const ONE_ITEM_VERSIONS: StyleVersion[] = [
  {
    id: "monday",
    occasion: "Đầu tuần công sở",
    title: "Thanh lịch ngày đầu tuần",
    description:
      "Ngày đầu tuần cần sự gọn gàng và tự tin. Một chiếc áo len tông trung tính phối cùng quần âu hoặc chân váy đứng phom giúp diện mạo sáng bừng mà không hề cứng nhắc.",
    formula: "Áo giữ nhiệt Warm Plus + Áo len Woolmark + Quần âu hoặc chân váy chữ A",
    image: "/images/office-chic-news.jpg",
  },
  {
    id: "weekend",
    occasion: "Cuối tuần xuống phố",
    title: "Phóng khoáng cuối tuần",
    description:
      "Vẫn chiếc áo len yêu thích ấy, chỉ cần đổi sang quần jeans ống suông và đôi sneaker quen thuộc, bạn đã có ngay phiên bản trẻ trung, tự do cho buổi cà phê cuối tuần.",
    formula: "Áo len phom vừa + Quần jeans ống suông + Sneaker và mũ len",
    image: "/images/street-casual-couple.jpg",
  },
  {
    id: "coldest",
    occasion: "Ngày gió lạnh sâu",
    title: "Khoác thêm lớp ngày lạnh",
    description:
      "Khi gió mùa về sâu hơn, thêm một chiếc áo khoác lông vũ hoặc áo dạ sáng màu bên ngoài là đủ tạo nên một outfit hoàn toàn mới, ấm áp trọn vẹn mà vẫn giữ gu riêng.",
    formula: "Warm Plus + Áo len điểm nhấn + Áo khoác lông vũ 100%",
    image: "/images/mix-match-flatlay.jpg",
  },
];

export const CHALLENGE_STEPS = [
  {
    title: "Chọn thiết kế mùa đông",
    body: "Lựa chọn những sản phẩm mùa đông CANIFA phù hợp với phong cách và nhu cầu của bạn.",
  },
  {
    title: "Tự phối chất riêng",
    body: "Tự do kết hợp một outfit mùa đông mang dấu ấn cá nhân. Đừng ngại thử gam màu hay cách phối mới.",
  },
  {
    title: "Ghi lại và chia sẻ",
    body: "Chụp ảnh hoặc quay video outfit của bạn và đăng tải công khai trên Facebook, Instagram hoặc TikTok.",
  },
  {
    title: "Gắn thẻ dự thi",
    body: "Sử dụng đầy đủ bộ hashtag #AmTronMuaDong #DepTronChatRieng #CANIFAWinterStyle và gắn thẻ fanpage CANIFA.",
  },
];

export const CHALLENGE_PRIZES = [
  {
    count: "1 giải",
    name: "Đẹp trọn chất riêng",
    criteria: "Dành cho outfit thể hiện dấu ấn cá nhân và sự sáng tạo nổi bật nhất.",
  },
  {
    count: "2 giải",
    name: "Phối đồ ấn tượng",
    criteria: "Dành cho những cách kết hợp trang phục độc đáo và có tính ứng dụng cao.",
  },
  {
    count: "2 giải",
    name: "Yêu thích nhất",
    criteria: "Dành cho các bài dự thi nhận được nhiều lượt tương tác hợp lệ nhất.",
  },
];
