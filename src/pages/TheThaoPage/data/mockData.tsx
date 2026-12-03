import type {FeaturedPost, LeagueItem, MenuItem, Post, Story} from "../types";

const img = (seed: string, w = 640, h = 360) =>
    `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const leagues: LeagueItem[] = [
    {id: "epl", label: "Premier League", to: "#"},
    {id: "c1", label: "UEFA Champions League", to: "#"},
    {id: "vleague", label: "V.League", to: "#"},
    {id: "laliga", label: "La Liga", to: "#"},
    {id: "bundesliga", label: "Bundesliga", to: "#"},
    {id: "seriea", label: "Serie A", to: "#"},
    {id: "c2", label: "UEFA Europa League", to: "#"},
    {id: "ligue1", label: "Ligue 1", to: "#"},
    {id: "thethao", label: "Thể thao", to: "#"},
];

export const menuItems: MenuItem[] = [
    {id: "home", label: "Bóng đá thể thao", icon: "🏠", to: "/the-thao"},
    {id: "24h", label: "24h.com.vn", icon: "🕒", to: "/"},
    {id: "post", label: "Đăng bài", icon: "✏️", to: "#"},
    {id: "manage-posts", label: "Quản lý bài viết", icon: "📄", to: "#"},
    {id: "manage-comments", label: "Quản lý bình luận", icon: "💬", to: "#"},
    {id: "saved", label: "Bài đã lưu", icon: "🔖", to: "#"},
];

export const hotTags: string[] = [
    "#Dự đoán tỷ số",
    "#CLB Manchester United",
    "#CLB Arsenal",
    "#CLB Real Madrid",
    "#CLB Liverpool",
    "#CLB Barcelona",
];

export const stories: Story[] = [
    {
        id: "s1",
        title: "Lịch thi đấu bóng đá hôm nay: Tâm điểm đại chiến Barca đấu Atletico",
        image: img("story1", 400, 460),
        badge: "LALIGA"
    },
    {
        id: "s2",
        title: "Messi, Ronaldo và những tình bạn còn quý giá hơn cả danh hiệu",
        image: img("story2", 400, 460),
        badge: "Premier League"
    },
    {id: "s3", title: "Jason Wilcox sai lầm \"tại hại\" ở đâu thế nào?", image: img("story3", 400, 460)},
    {id: "s4", title: "Top 5 bàn thắng đẹp nhất vòng đấu", image: img("story4", 400, 460)},
    {id: "s5", title: "Nhận định cuộc đua vô địch Ngoại hạng Anh", image: img("story5", 400, 460)},
];

export const posts: Post[] = [
    {
        id: "p1",
        author: {id: "a1", name: "Nguyễn Thông"},
        timeAgo: "47 phút trước",
        title: "Messi, Ronaldo và những tình bạn còn quý giá hơn cả danh hiệu",
        subtitle: "Những mối quan hệ điển hình nhất",
        paragraphs: [
            "Bóng đá là môi trường cạnh tranh khốc liệt, nơi các cầu thủ luôn phải chiến đấu vì danh hiệu và vị trí trong đội hình.",
            "Tuy nhiên, môn thể thao vua cũng chứng kiến những tình bạn đáng ngưỡng mộ, vượt qua cả ranh giới đối thủ và màu áo câu lạc bộ.",
            "Từ phòng thay đồ đến những buổi tập chung, những người đồng đội ấy vẫn giữ liên lạc và dành cho nhau sự tôn trọng hiếm có.",
        ],
        images: [img("post1a", 640, 360), img("post1b", 640, 360)],
    },
    {
        id: "p2",
        author: {id: "a2", name: "Quang Trung"},
        timeAgo: "2 giờ trước",
        title: "Barca và Atletico: cuộc chiến không khoan nhượng",
        paragraphs: [
            "Trận đấu được xem là bước ngoặt trong cuộc đua vô địch La Liga mùa này.",
            "Hai đội đều có lực lượng gần như đầy đủ và đặt mục tiêu giành trọn ba điểm.",
        ],
        images: [img("post2a", 640, 360)],
    },
    {
        id: "p3",
        author: {id: "a3", name: "Tuấn Kiệt"},
        timeAgo: "5 giờ trước",
        title: "Hàng thủ Arsenal: bức tường thép của mùa giải",
        paragraphs: [
            "Arsenal đang có hàng thủ chắc chắn nhất giải đấu với số bàn thua thấp kỳ lục.",
            "Bí quyết nằm ở sự ăn ý giữa cặp trung vệ và tuyến giữa biết lùi sâu hỗ trợ.",
        ],
        images: [img("post3a", 640, 360)],
    },
];

export const featuredPosts: FeaturedPost[] = [
    {
        id: "f1",
        author: {id: "a2", name: "Quang Trung"},
        timeAgo: "6 giờ trước",
        title: "Michael Carrick mới là người chịu thiệt thòi nhất trong cuộc khủng hoảng của MU",
        image: img("feat1", 420, 280),
        likes: 1,
        comments: 0,
        views: "1,3K"
    },
    {
        id: "f2",
        author: {id: "a3", name: "Tuấn Kiệt"},
        timeAgo: "2 giờ trước",
        title: "MU cần chấp nhận một mùa giải thất bại để hướng đến tương lai cùng HLV Pochettino?",
        image: img("feat2", 420, 280),
        likes: 4,
        comments: 2,
        views: "980"
    },
    {
        id: "f3",
        author: {id: "a4", name: "Minh Khoa"},
        timeAgo: "8 giờ trước",
        title: "Chelsea đang xây dựng đội hình trẻ nhất lịch sử Ngoại hạng Anh",
        image: img("feat3", 420, 280),
        likes: 12,
        comments: 5,
        views: "2,1K"
    },
];