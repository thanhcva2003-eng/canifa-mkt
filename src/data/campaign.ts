export interface TunnelLook {
  id: string;
  lookNumber?: string;
  title: string;
  shortTitle: string;
  subtitle?: string;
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
}

export interface QuizOption {
  key: "A" | "B" | "C" | "D";
  text: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface QuizResultProfile {
  key: "A" | "B" | "C" | "D";
  styleName: string;
  tagline: string;
  description: string;
  recommendedLookId: string;
  image: string;
  suggestedItems: string[];
}

export const TUNNEL_LOOKS: TunnelLook[] = [
  {
    id: "office-chic",
    lookNumber: "LOOK 01",
    title: "Office Chic",
    shortTitle: "Office Chic",
    subtitle: "Thanh lịch nhưng không nhàm chán",
    category: "Thanh lịch công sở",
    lookTag: "LOOK 01 · Thanh lịch nhưng không nhàm chán",
    quote:
      "Ai nói trang phục công sở mùa đông phải gắn liền với những gam màu trầm và cách phối đồ cứng nhắc?",
    description:
      "Ai nói trang phục công sở mùa đông phải gắn liền với những gam màu trầm và cách phối đồ cứng nhắc? Kết hợp áo len cùng quần âu hoặc áo khoác dáng thanh lịch để tạo nên diện mạo chỉn chu nhưng vẫn có điểm nhấn riêng.",
    image: "/images/office-chic-news.jpg",
    secondaryImage: "/images/office-chic-cafe.jpg",
    pieces: [
      "Áo len Woolmark cổ tròn hoặc cổ cao",
      "Quần âu hoặc chân váy đứng phom",
      "Áo khoác dáng thanh lịch (blazer / măng tô)",
    ],
    paletteNote: "Trắng kem · Nâu camel · Xám thanh lịch",
  },
  {
    id: "street-style",
    lookNumber: "LOOK 02",
    title: "Street Style",
    shortTitle: "Street Style",
    subtitle: "Năng động, tự do xuống phố",
    category: "Năng động xuống phố",
    lookTag: "LOOK 02 · Năng động, tự do xuống phố",
    quote:
      "Chỉ cần thay đổi màu sắc hay kiểu dáng, bạn đã có thể biến hóa outfit quen thuộc thành diện mạo đầy năng lượng.",
    description:
      "Nếu yêu thích sự trẻ trung và thoải mái, hãy thử kết hợp áo nỉ hoặc áo len cùng quần jeans và sneaker. Chỉ cần thay đổi màu sắc hay kiểu dáng, bạn đã có thể biến hóa outfit quen thuộc thành diện mạo đầy năng lượng.",
    image: "/images/street-stripe-knit.jpg",
    secondaryImage: "/images/street-hoodie-couple.jpg",
    pieces: [
      "Áo nỉ, hoodie hoặc áo len dáng rộng",
      "Áo giữ nhiệt Warm Plus lớp trong",
      "Quần jeans ống rộng & sneaker năng động",
    ],
    paletteNote: "Xanh navy · Trắng sáng · Đỏ nổi bật",
  },
  {
    id: "minimal-style",
    lookNumber: "LOOK 03",
    title: "Minimal Style",
    shortTitle: "Minimal Style",
    subtitle: "Tối giản nhưng có gu",
    category: "Tối giản tinh tế",
    lookTag: "LOOK 03 · Tối giản nhưng có gu",
    quote:
      "Không cần quá nhiều màu sắc hay phụ kiện, phong cách tối giản vẫn tạo nên sức hút riêng.",
    description:
      "Không cần quá nhiều màu sắc hay phụ kiện, phong cách tối giản vẫn tạo nên sức hút riêng. Những item có thiết kế cơ bản, gam màu trung tính khi kết hợp hài hòa sẽ mang đến vẻ ngoài tinh tế, dễ ứng dụng trong nhiều hoàn cảnh.",
    image: "/images/minimal-refined-ease.jpg",
    secondaryImage: "/images/minimal-camel-couple.jpg",
    pieces: [
      "Áo len basic hoặc cardigan tông trung tính",
      "Áo giữ nhiệt Warm Plus ôm gọn",
      "Quần ống suông hoặc chân váy tối giản",
    ],
    paletteNote: "Be cát · Kem sữa · Nâu hạt dẻ",
  },
  {
    id: "family-look",
    lookNumber: "LOOK 04",
    title: "Family Look",
    shortTitle: "Family Look",
    subtitle: "Cùng nhau ấm áp, cùng nhau có gu",
    category: "Gắn kết gia đình",
    lookTag: "LOOK 04 · Cùng nhau ấm áp, cùng nhau có gu",
    quote:
      "Không nhất thiết phải mặc giống nhau, mỗi thành viên vẫn có thể thể hiện cá tính riêng trong tổng thể gắn kết.",
    description:
      "Mùa đông sẽ thêm ý nghĩa khi cả gia đình cùng lựa chọn những trang phục vừa thoải mái, vừa hài hòa về màu sắc và phong cách. Không nhất thiết phải mặc giống nhau, mỗi thành viên vẫn có thể thể hiện cá tính riêng trong tổng thể gắn kết.",
    image: "/images/family-minimal-trio.jpg",
    secondaryImage: "/images/family-holiday-colors.jpg",
    pieces: [
      "Bộ đồ nỉ gia đình mềm ấm, dễ vận động",
      "Áo len đồng điệu bảng màu trung tính & đỏ lễ hội",
      "Áo khoác lông vũ nhẹ ấm cho cả nhà",
    ],
    paletteNote: "Xám sáng · Kem ấm · Đỏ CANIFA",
  },
  {
    id: "woolmark-study",
    title: "Woolmark Knit",
    shortTitle: "Woolmark",
    category: "Nét thanh lịch từ chất len",
    lookTag: "Chất liệu Woolmark",
    quote:
      "Vẻ đẹp tinh tế, dễ ứng dụng từ chất liệu len chứng nhận quốc tế Woolmark.",
    description:
      "Những sản phẩm len sử dụng len được chứng nhận Woolmark là lựa chọn dành cho những ai yêu thích chất liệu len và vẻ đẹp tinh tế, dễ ứng dụng.",
    image: "/images/woolmark-knit-flatlay.jpg",
    secondaryImage: "/images/cert-woolmark.jpg",
    pieces: [
      "Len lông cừu chứng nhận Woolmark",
      "Cardigan dệt gân mềm mịn",
      "Áo gile len họa tiết quả trám",
    ],
    paletteNote: "Xanh rêu · Tím khói · Trắng tự nhiên",
  },
  {
    id: "warm-plus",
    title: "Warm Plus",
    shortTitle: "Warm Plus",
    category: "Thêm một lớp ấm, thêm nhiều cách phối",
    lookTag: "Lớp giữ nhiệt linh hoạt",
    quote:
      "Đừng để những ngày lạnh khiến bạn phải bó hẹp lựa chọn trang phục.",
    description:
      "Áo giữ nhiệt Warm Plus có thể trở thành lớp áo bên trong, kết hợp cùng áo sơ mi, áo len hoặc áo khoác bên ngoài, linh hoạt và gọn gàng trong tổng thể.",
    image: "/images/layering-editorial-duo.jpg",
    secondaryImage: "/images/warmplus-inner-layer.jpg",
    pieces: [
      "Áo giữ nhiệt Warm Plus cổ cao / cổ tròn",
      "Sơ mi hoặc áo len lớp giữa",
      "Áo khoác ngoài nhẹ dáng",
    ],
    paletteNote: "Đỏ trầm · Be sáng · Trắng kem",
  },
  {
    id: "down-jacket",
    title: "Lông vũ 100%",
    shortTitle: "Lông vũ 100%",
    category: "Đồng hành cùng những ngày gió lạnh",
    lookTag: "Nhẹ mà ấm",
    quote:
      "Khi nhiệt độ giảm sâu, một chiếc áo khoác phù hợp sẽ trở thành người bạn đồng hành không thể thiếu.",
    description:
      "Các sản phẩm áo khoác lông vũ 100% của CANIFA mang đến thêm lựa chọn cho những ngày lạnh, phù hợp từ đường đi làm đến những buổi dạo phố hay chuyến đi cuối tuần.",
    image: "/images/down-puffer-vest.jpg",
    secondaryImage: "/images/material-kids-coat.jpg",
    pieces: [
      "Áo khoác lông vũ 100% siêu nhẹ",
      "Áo gile lông vũ phối layering",
      "Phối cùng len mỏng và quần jeans",
    ],
    paletteNote: "Trắng tuyết · Oải hương nhạt · Be sáng",
  },
  {
    id: "cafe-tailor",
    title: "Quiet Camel",
    shortTitle: "Quiet Camel",
    category: "Nhịp phố mùa lạnh",
    lookTag: "Sắc ấm đầu đông",
    quote:
      "Một chút sắc sáng ấm áp giữa phố đông đủ để đánh thức cảm hứng mặc đẹp mỗi sáng.",
    description:
      "Cách phối đơn giản giữa áo khoác sáng màu, chân váy và sơ mi mang lại tinh thần phóng khoáng pha lẫn nét thanh lịch hiện đại.",
    image: "/images/office-chic-cafe.jpg",
    secondaryImage: "/images/mix-shirt-layering.jpg",
    pieces: [
      "Áo khoác dạ sáng màu",
      "Áo len cổ lọ mỏng",
      "Chân váy đồng tông ấm",
    ],
    paletteNote: "Kem đá · Nâu gỗ · Camel ấm",
  },
  {
    id: "holiday-warmth",
    title: "Sắc màu mùa lễ",
    shortTitle: "Sắc mùa lễ",
    category: "Tủ đồ cuối năm",
    lookTag: "Đổi mới gam màu",
    quote:
      "Hãy thử một cách phối mới, chọn một gam màu khác biệt và tự tin xuất hiện với diện mạo mà bạn yêu thích.",
    description:
      "Điểm xuyết sắc đỏ CANIFA rực rỡ trên nền kem sáng mang lại nguồn năng lượng ấm áp cho những ngày cuối năm se lạnh.",
    image: "/images/family-holiday-colors.jpg",
    secondaryImage: "/images/mix-match-flatlay.jpg",
    pieces: [
      "Áo len đỏ CANIFA nổi bật",
      "Áo khoác dáng dài trung tính",
      "Phụ kiện len đồng điệu",
    ],
    paletteNote: "Đỏ CANIFA · Trắng kem · Xanh navy",
  },
];

export const MATERIAL_CHAPTERS: MaterialChapter[] = [
  {
    id: "woolmark",
    name: "WOOLMARK",
    headline: "WOOLMARK – Nét thanh lịch từ chất len",
    lead: "Một chiếc áo len luôn là món đồ khó thiếu trong tủ quần áo mùa đông. Không chỉ mang lại cảm giác ấm áp, len còn dễ dàng kết hợp với nhiều kiểu trang phục, từ phong cách công sở chỉn chu đến những outfit dạo phố nhẹ nhàng.",
    detail:
      "Những sản phẩm len sử dụng len được chứng nhận Woolmark là lựa chọn dành cho những ai yêu thích chất liệu len và vẻ đẹp tinh tế, dễ ứng dụng. Chỉ cần kết hợp cùng quần âu, chân váy hay một chiếc áo khoác phù hợp, bạn đã có thể tạo nên diện mạo mới mẻ mà không cần quá nhiều chi tiết cầu kỳ.",
    image: "/images/woolmark-knit-flatlay.jpg",
    proofImage: "/images/cert-woolmark.jpg",
    proofCaption:
      "CANIFA là thương hiệu thời trang đầu tiên tại Việt Nam đạt chứng chỉ len quốc tế Woolmark.",
  },
  {
    id: "warm-plus",
    name: "WARM PLUS",
    headline: "WARM PLUS – Thêm một lớp ấm, thêm nhiều cách phối",
    lead: "Đừng để những ngày lạnh khiến bạn phải bó hẹp lựa chọn trang phục. Áo giữ nhiệt Warm Plus có thể trở thành lớp áo bên trong, kết hợp cùng áo sơ mi, áo len hoặc áo khoác bên ngoài.",
    detail:
      "Đây là lựa chọn giúp bạn linh hoạt hơn khi phối nhiều lớp trang phục, đồng thời vẫn hướng đến sự gọn gàng trong tổng thể.",
    image: "/images/layering-editorial-duo.jpg",
    proofImage: "/images/warmplus-inner-layer.jpg",
    proofCaption:
      "Áo giữ nhiệt Warm Plus ôm gọn cơ thể, mở ra nhiều công thức layering mùa đông.",
  },
  {
    id: "long-vu",
    name: "LÔNG VŨ 100%",
    headline: "LÔNG VŨ 100% – Đồng hành cùng những ngày gió lạnh",
    lead: "Khi nhiệt độ giảm sâu, một chiếc áo khoác phù hợp sẽ trở thành người bạn đồng hành không thể thiếu. Các sản phẩm áo khoác lông vũ 100% của CANIFA mang đến thêm lựa chọn cho những ngày lạnh, phù hợp với nhiều hoạt động thường ngày.",
    detail:
      "Dù là trên đường đến nơi làm việc, trong những buổi dạo phố hay chuyến đi cuối tuần, chiếc áo khoác không chỉ giúp hoàn thiện trang phục mà còn góp phần tạo nên dấu ấn phong cách riêng.",
    image: "/images/down-puffer-vest.jpg",
    proofImage: "/images/store-rack-coats.jpg",
    proofCaption:
      "Thiết kế áo khoác và gile lông vũ 100% siêu nhẹ, ấm áp từ CANIFA.",
  },
  {
    id: "do-ni-gia-dinh",
    name: "ĐỒ NỈ GIA ĐÌNH",
    headline: "ĐỒ NỈ GIA ĐÌNH – Ấm áp trong những khoảnh khắc bên nhau",
    lead: "Mùa đông còn là khoảng thời gian dành cho những buổi đi chơi, những chuyến du lịch ngắn ngày hay những khoảnh khắc cả gia đình cùng quây quần.",
    detail:
      "Những bộ đồ nỉ gia đình là gợi ý dành cho các hoạt động thường ngày, nơi sự thoải mái và tính đồng điệu được đặt lên hàng đầu. Không cần mặc giống hệt nhau, mỗi thành viên vẫn có thể lựa chọn trang phục phù hợp với cá tính riêng nhưng cùng chia sẻ một tinh thần gắn kết.",
    image: "/images/family-minimal-trio.jpg",
    proofImage: "/images/material-fleece-detail.jpg",
    proofCaption:
      "Bề mặt nỉ mềm mại, giữ ấm thoải mái cho mọi hoạt động gắn kết của cả gia đình.",
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      "Khi lựa chọn trang phục cho một ngày mùa đông, bạn ưu tiên điều gì?",
    options: [
      {
        key: "A",
        text: "Thanh lịch, chỉn chu và phù hợp với nhiều hoàn cảnh.",
      },
      {
        key: "B",
        text: "Trẻ trung, năng động và có điểm nhấn cá tính.",
      },
      {
        key: "C",
        text: "Đơn giản, tinh tế và dễ dàng kết hợp.",
      },
      {
        key: "D",
        text: "Thoải mái, ấm áp và thuận tiện cho cả gia đình.",
      },
    ],
  },
  {
    id: 2,
    question: "Item nào không thể thiếu trong tủ đồ mùa đông của bạn?",
    options: [
      { key: "A", text: "Áo khoác dáng dài hoặc áo len cổ cao." },
      { key: "B", text: "Hoodie, áo khoác cá tính hoặc áo nỉ oversize." },
      { key: "C", text: "Áo len basic, cardigan hoặc áo giữ nhiệt." },
      {
        key: "D",
        text: "Áo nỉ, áo phao và những món đồ mềm mại, ấm áp.",
      },
    ],
  },
  {
    id: 3,
    question: "Khi phối đồ, bạn thường thích cách kết hợp nào?",
    options: [
      {
        key: "A",
        text: "Áo len phối quần âu, khoác ngoài blazer hoặc măng tô.",
      },
      { key: "B", text: "Hoodie phối quần jeans rộng và sneaker." },
      {
        key: "C",
        text: "Áo len basic phối quần jeans hoặc quần ống suông.",
      },
      {
        key: "D",
        text: "Những set đồ đồng điệu, thoải mái và dễ vận động.",
      },
    ],
  },
  {
    id: 4,
    question:
      "Nếu có một buổi đi chơi vào cuối tuần mùa đông, bạn sẽ chọn outfit nào?",
    options: [
      {
        key: "A",
        text: "Một set đồ thanh lịch, thời thượng để tự tin xuất hiện.",
      },
      {
        key: "B",
        text: "Outfit nổi bật, phá cách để thể hiện cá tính.",
      },
      { key: "C", text: "Trang phục tối giản nhưng vẫn có gu." },
      {
        key: "D",
        text: "Set đồ ấm áp, thoải mái để tận hưởng thời gian bên người thân.",
      },
    ],
  },
  {
    id: 5,
    question:
      "Bạn muốn mọi người nhớ đến phong cách của mình bởi điều gì?",
    options: [
      { key: "A", text: "Sự thanh lịch và chuyên nghiệp." },
      { key: "B", text: "Sự trẻ trung và khác biệt." },
      { key: "C", text: "Sự tinh tế và tối giản." },
      { key: "D", text: "Sự gần gũi và ấm áp." },
    ],
  },
];

export const QUIZ_RESULTS: Record<"A" | "B" | "C" | "D", QuizResultProfile> = {
  A: {
    key: "A",
    styleName: "Office Chic – Thanh lịch, hiện đại",
    tagline: "Chỉn chu, thời thượng và luôn có điểm nhấn tinh tế.",
    description:
      "Bạn yêu thích sự thanh lịch, chuyên nghiệp nhưng không hề cứng nhắc. Một chiếc áo len Woolmark cổ cao phối cùng quần âu và áo khoác dáng dài sẽ giúp bạn tự tin tỏa sáng từ công sở đến những buổi hẹn cuối ngày.",
    recommendedLookId: "office-chic",
    image: "/images/office-chic-news.jpg",
    suggestedItems: [
      "Áo len Woolmark cổ cao / cổ tròn",
      "Áo khoác dạ hoặc blazer dáng thanh lịch",
      "Quần âu hoặc chân váy chữ A",
    ],
  },
  B: {
    key: "B",
    styleName: "Street Style – Năng động, cá tính",
    tagline: "Trẻ trung, phóng khoáng và tràn đầy năng lượng xuống phố.",
    description:
      "Bạn không ngại thử nghiệm màu sắc mới và những phom dáng phá cách. Hoodie, áo nỉ oversize hay áo len kẻ ngang phối cùng quần jeans ống rộng và sneaker chính là công thức giúp bạn bật chất riêng mỗi lần xuất hiện.",
    recommendedLookId: "street-style",
    image: "/images/street-stripe-knit.jpg",
    suggestedItems: [
      "Hoodie / áo nỉ oversize hoặc áo len dáng rộng",
      "Áo giữ nhiệt Warm Plus lớp trong",
      "Quần jeans ống rộng & sneaker",
    ],
  },
  C: {
    key: "C",
    styleName: "Minimal Style – Tối giản, tinh tế",
    tagline: "Đơn giản, chuẩn phom và cuốn hút từ những gam màu trung tính.",
    description:
      "Bạn tin rằng vẻ đẹp bền vững nằm ở chất liệu và sự vừa vặn. Áo len basic, cardigan cùng áo giữ nhiệt Warm Plus trên bảng màu be – kem – xám trung tính mang lại tổng thể tinh tế, dễ ứng dụng trong mọi hoàn cảnh.",
    recommendedLookId: "minimal-style",
    image: "/images/minimal-refined-ease.jpg",
    suggestedItems: [
      "Áo len basic hoặc cardigan tông trung tính",
      "Áo giữ nhiệt Warm Plus ôm gọn",
      "Quần ống suông tối giản",
    ],
  },
  D: {
    key: "D",
    styleName: "Casual Chic – Ấm áp, thoải mái",
    tagline: "Gần gũi, êm ái và gắn kết trọn vẹn bên những người thân yêu.",
    description:
      "Sự thoải mái, ấm áp và tinh thần đồng điệu luôn là ưu tiên hàng đầu của bạn. Những bộ đồ nỉ gia đình mềm mại và áo khoác lông vũ 100% siêu nhẹ từ CANIFA sẽ đồng hành cùng bạn trong mọi khoảnh khắc mùa đông đáng nhớ.",
    recommendedLookId: "family-look",
    image: "/images/family-minimal-trio.jpg",
    suggestedItems: [
      "Bộ đồ nỉ gia đình mềm ấm, dễ vận động",
      "Áo khoác lông vũ 100% siêu nhẹ",
      "Set đồ đồng điệu màu sắc cho cả nhà",
    ],
  },
};

export const CHALLENGE_STEPS = [
  {
    title: "Chọn item yêu thích",
    body: "Chọn item mùa đông CANIFA bạn yêu thích.",
  },
  {
    title: "Tự tin mix & match",
    body: "Tự tin mix & match, tạo outfit mang dấu ấn riêng.",
  },
  {
    title: "Ghi lại & chia sẻ",
    body: "Chụp ảnh hoặc quay video outfit và đăng công khai trên Facebook, Instagram hoặc TikTok.",
  },
  {
    title: "Gắn thẻ & hashtag",
    body: "Gắn thẻ fanpage CANIFA và thêm hashtag: #AmTronMuaDong #DepTronChatRieng #CANIFAWinterStyle.",
  },
];

export const CHALLENGE_PRIZES = [
  {
    count: "01 giải",
    name: "Đẹp trọn chất riêng",
    criteria: "Outfit sáng tạo, thể hiện cá tính nổi bật.",
  },
  {
    count: "02 giải",
    name: "Phối đồ cực chất",
    criteria: "Cách mix & match độc đáo, đầy tính ứng dụng.",
  },
  {
    count: "02 giải",
    name: "Được yêu thích nhất",
    criteria: "Bài dự thi có lượt tương tác cao nhất.",
  },
];
