// ==========================================
// TẠO DỮ LIỆU SẢN PHẨM THEO NGÀNH HỌC & THƯƠNG HIỆU
// ==========================================

const DEFAULT_PRODUCT_CATALOG_VERSION = 1;
const DEFAULT_PRODUCT_IMAGE_VERSION = 6;

const fallbackProductImageByMajor = {
    pc: 'images/pc-i9.jpg',
    it: 'images/pc-i5.jpg',
    ai: 'images/rtx-5080.jpg',
    network: 'images/pc-i9.jpg',
    design: 'images/G-VN Phantom i7-14700F  RTX 4070.jpg',
    electrical: 'images/pc-i5.jpg',
    headphone: 'images/Tai nghe chụp tai Gaming .jpg',
    gear: 'images/ghe-gaming.jpg',
    component: 'images/mainboard.jpg'
};

const legacyProductImageByName = {
    'PC i5 Eco': 'images/pc-i5.jpg',
    'PC White': 'images/pc-white.jpg',
    'Logitech G733': 'images/Tai nghe Logitech G733 LIGHTSPEED .jpg',
    'Ghế Gaming': 'images/ghe-gaming.jpg',
    'Bàn phím RGB': 'images/ban-phim.jpg',
    'Chuột Gaming': 'images/chuot-gaming.jpg',
    'RTX 5080': 'images/rtx-5080.jpg',
    'RAM 32GB': 'images/ram-32gb.jpg',
    'Mainboard': 'images/mainboard.jpg'
};

function buildFreeProductImageUrl(photoId) {
    return `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=900`;
}

function resolveProductImage(image, major) {
    const imageUrl = String(image || '').trim();
    if (/^https?:\/\//i.test(imageUrl) || /^(?:\.\/)?images[\\/]/i.test(imageUrl)) return imageUrl;
    return fallbackProductImageByMajor[major] || fallbackProductImageByMajor.pc;
}

function buildDefaultProducts() {
    const majorProducts = {
        pc: [
            { 
                name: 'PC Gaming ASUS ROG Strix RTX 4060', 
                price: 38900000, 
                oldPrice: 42900000,
                isBestSeller: true, 
                isFlashSale: true,
                img: 'images/Bộ PC Gaming Intel Core i9-14900K.jpg', 
                desc: 'PC gaming ASUS cấu hình mạnh với CPU Intel Core i7 và card đồ họa RTX 4060, phù hợp chơi game và làm đồ họa.',
                reviews: [
                    { username: 'HoangLong', rating: 5, comment: 'PC chạy mượt các game phổ biến và xử lý đồ họa tốt.', date: '20/09/2026' }
                ]
            },
            { 
                name: 'PC Gaming MSI Raider Core i9 RTX 4080', 
                price: 54900000, 
                oldPrice: 62000000, 
                isFlashSale: true, 
                img: 'images/pc-i9.jpg', 
                desc: 'PC gaming MSI dùng CPU Intel Core i9 và RTX 4080, dành cho chơi game độ phân giải cao và dựng nội dung.',
                reviews: [
                    { username: 'MinhTri', rating: 5, comment: 'Hiệu năng mạnh, chơi game và render đều nhanh.', date: '18/09/2026' }
                ]
            },
            { 
                name: 'PC Esport Gaming Ryzen 5 5600G', 
                price: 11500000, 
                oldPrice: 13500000,
                isBestSeller: true, 
                img: 'images/PC Esport Ryzen 5 5600G.jpg', 
                desc: 'Dàn PC Gaming quốc dân tối ưu chi phí, mượt mà LMHT, CS:GO, Valorant và tác vụ học tập.',
                reviews: []
            },
            { 
                name: 'Tai nghe Razer BlackShark V2 Pro Gaming', 
                price: 4290000, 
                oldPrice: 5190000, 
                isFlashSale: true, 
                img: 'images/Razer BlackShark V2 Pro.jpg', 
                desc: 'Tai nghe Razer esports không dây hàng đầu, âm thanh vòm THX Spatial Audio định vị cực chuẩn.',
                reviews: []
            },
            { 
                name: 'PC Gaming Acer Nitro Core i5 RTX 3050', 
                price: 21990000, 
                img: 'images/pc-i5.jpg', 
                desc: 'PC gaming tầm trung dùng CPU Core i5 và RTX 3050, phù hợp chơi game Full HD và học tập.',
                reviews: []
            },
            { 
                name: 'Tai nghe Gaming Logitech G733 LIGHTSPEED', 
                price: 2990000, 
                oldPrice: 3690000, 
                isFlashSale: true, 
                img: 'images/Tai nghe Logitech G733 LIGHTSPEED .jpg', 
                desc: 'Tai nghe không dây Logitech siêu nhẹ, đèn LED RGB Lightsync và micro tích hợp bộ lọc Blue VO!CE.',
                reviews: []
            }
        ],
        it: [
            { 
                name: 'PC Workstation lập trình Intel Core i7', 
                price: 28900000, 
                isBestSeller: true, 
                img: 'images/pc-i5.jpg', 
                desc: 'Máy tính để bàn cho lập trình, biên dịch dự án lớn, chạy máy ảo và các công cụ phát triển phần mềm.',
                reviews: [
                    { username: 'DevHanoi', rating: 5, comment: 'Chạy IDE, Docker và máy ảo ổn định.', date: '21/09/2026' }
                ]
            },
            { 
                name: 'Enterprise IT Solution PC Core i5', 
                price: 12000000, 
                isBestSeller: true, 
                img: 'images/pc-white.jpg', 
                desc: 'Máy tính doanh nghiệp cho học tập, lập trình Web/Mobile và làm việc CNTT hiệu quả.',
                reviews: []
            },
            { 
                name: 'Developer Lab Workstation Intel i7', 
                price: 28000000, 
                oldPrice: 34000000, 
                isFlashSale: true, 
                img: 'images/pc-i9.jpg', 
                desc: 'PC phát triển phần mềm, test hệ thống microservices và triển khai dự án tích hợp.',
                reviews: []
            },
            { 
                name: 'Software Engineering Pro Workstation', 
                price: 22500000, 
                img: 'images/G-VN Phantom i7-14700F  RTX 4070.jpg', 
                desc: 'Máy tính tối ưu dựng project lớn, biên dịch mã nguồn và chạy máy ảo đa môi trường.',
                reviews: []
            },
            { 
                name: 'Bàn phím cơ lập trình viên Gaming Pro', 
                price: 1850000, 
                img: 'images/ban-phim.jpg', 
                desc: 'Bàn phím cơ gõ êm, switch cơ học độ bền 80 triệu lần bấm, hỗ trợ hot-swap tiện lợi.',
                reviews: []
            }
        ],
        ai: [
            { 
                name: 'Enterprise AI Workstation Pro RTX 5080', 
                price: 65000000, 
                isBestSeller: true, 
                img: 'images/pc-i9.jpg', 
                desc: 'Workstation AI doanh nghiệp trang bị card RTX 5080, xử lý dữ liệu lớn và huấn luyện mô hình học máy LLM.',
                reviews: [
                    { username: 'DataScientist', rating: 5, comment: 'Tốc độ train model nhanh gấp 3 lần card đời trước, rất đáng tiền.', date: '22/09/2026' }
                ]
            },
            { 
                name: 'Deep Learning Workstation Max i9-14900K', 
                price: 72000000, 
                img: 'images/Bộ PC Gaming Intel Core i9-14900K.jpg', 
                desc: 'Workstation chuyên sâu cho deep learning với CPU Intel Core i9-14900K 24 nhân 32 luồng đỉnh cao.',
                reviews: []
            },
            { 
                name: 'Data Science Enterprise X Supercomputer', 
                price: 59000000, 
                oldPrice: 67000000, 
                isFlashSale: true, 
                img: 'images/pc-white.jpg', 
                desc: 'Máy trạm phân tích khoa học dữ liệu, tính toán ma trận và mô hình hóa thuật toán phức tạp.',
                reviews: []
            },
            { 
                name: 'Card đồ họa Asus GeForce RTX 5060 Ti 16G', 
                price: 14500000, 
                img: 'images/GeForce RTX 5060 Ti 16G .jpg', 
                desc: 'Card đồ họa ASUS RTX 5060 Ti 16GB VRAM GDDR6, phục vụ chạy inference model và xử lý đồ họa AI.',
                reviews: []
            },
            { 
                name: 'AI Vision Studio 2026 High-Performance', 
                price: 43000000, 
                oldPrice: 49900000, 
                isFlashSale: true, 
                img: 'images/G-VN Phantom i7-14700F  RTX 4070.jpg', 
                desc: 'Máy tính AI phục vụ thị giác máy tính OpenCV, YOLO và phát triển ứng dụng nhận diện hình ảnh.',
                reviews: []
            }
        ],
        network: [
            { 
                name: 'Network Lab Core System Enterprise', 
                price: 21000000, 
                oldPrice: 25500000, 
                isFlashSale: true, 
                img: 'images/pc-i5.jpg', 
                desc: 'Máy tính chuyên dụng phòng lab mạng, mô phỏng hệ thống mạng ảo hóa EVE-NG và GNS3.',
                reviews: []
            },
            { 
                name: 'Cyber Security Lab PC Core i9 Defense', 
                price: 36000000, 
                isBestSeller: true, 
                img: 'images/pc-i9.jpg', 
                desc: 'Máy tính an ninh mạng phục vụ đào tạo pentest, kiểm thử lỗ hổng và phòng chống tấn công mạng.',
                reviews: []
            },
            { 
                name: 'Network Engineering Pro Workstation', 
                price: 26000000, 
                oldPrice: 31500000, 
                isFlashSale: true, 
                img: 'images/pc-white.jpg', 
                desc: 'Hệ thống quản trị mạng, cấu hình thiết bị switch/router Cisco, Juniper và firewall doanh nghiệp.',
                reviews: []
            },
            { 
                name: 'Enterprise Network Security Server Tower', 
                price: 39000000, 
                img: 'images/Bộ PC Gaming Intel Core i9-14900K.jpg', 
                desc: 'Máy chủ quản lý mạng cục bộ, cân bằng tải và giám sát hệ thống hạ tầng 24/7.',
                reviews: []
            },
            { 
                name: 'Routing & Switching Simulation PC System', 
                price: 24000000, 
                img: 'images/G-VN Phantom i7-14700F  RTX 4070.jpg', 
                desc: 'PC mô phỏng định tuyến chuyên sâu cho kỹ sư quản trị mạng CCNA, CCNP.',
                reviews: []
            }
        ],
        design: [
            { 
                name: 'PC Workstation đồ họa RTX 4070', 
                price: 59900000, 
                isBestSeller: true, 
                img: 'images/G-VN Phantom i7-14700F  RTX 4070.jpg', 
                desc: 'PC workstation trang bị RTX 4070 cho thiết kế 3D, dựng phim và xử lý đồ họa chuyên nghiệp.',
                reviews: [
                    { username: 'LinhDesign', rating: 5, comment: 'Dựng hình 3D và render video nhanh, ổn định.', date: '19/09/2026' }
                ]
            },
            { 
                name: 'Card đồ họa Gigabyte RTX 3050 Workstation', 
                price: 8990000, 
                isBestSeller: true, 
                img: 'images/GeForce RTX 3050 WINDFORCE OC .jpg', 
                desc: 'Card đồ họa rời Gigabyte RTX 3050 dành cho PC thiết kế 2D, chỉnh sửa ảnh và dựng hình cơ bản.',
                reviews: []
            },
            { 
                name: 'Creative Design Workstation White Edition', 
                price: 16500000, 
                img: 'images/pc-white.jpg', 
                desc: 'Máy tính đồ họa thanh lịch màu trắng cho thiết kế 2D Photoshop, Illustrator và thiết kế kiến trúc.',
                reviews: []
            },
            { 
                name: 'Multimedia Studio Pro 4K Editing', 
                price: 33000000, 
                img: 'images/pc-i9.jpg', 
                desc: 'Workstation chuyên render đồ họa 3D Blender, dựng phim Adobe Premiere và kỹ xảo kỹ thuật số.',
                reviews: []
            },
            { 
                name: 'Design Master Enterprise Studio Rig', 
                price: 31000000, 
                img: 'images/Bộ PC Gaming Intel Core i9-14900K.jpg', 
                desc: 'PC thiết kế doanh nghiệp tối ưu độ bền, card đồ họa rời mạnh mẽ và tản nhiệt êm ái.',
                reviews: []
            }
        ],
        electrical: [
            { 
                name: 'IoT Automation Workstation Pro Lab', 
                price: 24500000, 
                isBestSeller: true, 
                img: 'images/pc-i5.jpg', 
                desc: 'PC kỹ thuật phục vụ lập trình vi điều khiển STM32, Arduino, ESP32 và tự động hóa công nghiệp.',
                reviews: []
            },
            { 
                name: 'Industrial IoT Lab PC Siemens PLC Support', 
                price: 29000000, 
                oldPrice: 34900000, 
                isFlashSale: true, 
                img: 'images/pc-i9.jpg', 
                desc: 'Hệ thống máy tính giao tiếp chuẩn RS485, Modbus, điều khiển PLC Siemens và hệ thống SCADA.',
                reviews: []
            },
            { 
                name: 'Automation Control System Lab PC', 
                price: 27000000, 
                img: 'images/pc-white.jpg', 
                desc: 'Máy tính mô phỏng hệ thống điều khiển tự động, mô hình nhà máy thông minh và cánh tay robot.',
                reviews: []
            },
            { 
                name: 'Embedded Systems Workstation Microchip', 
                price: 32000000, 
                img: 'images/G-VN Phantom i7-14700F  RTX 4070.jpg', 
                desc: 'PC chuyên dụng cho kỹ sư hệ thống nhúng, thiết kế mạch Altium Designer và mô phỏng Proteus.',
                reviews: []
            },
            { 
                name: 'Smart Grid Research PC Power Lab', 
                price: 33500000, 
                img: 'images/Bộ PC Gaming Intel Core i9-14900K.jpg', 
                desc: 'Máy tính tính toán lưới điện thông minh, phân tích chất lượng điện năng và năng lượng tái tạo.',
                reviews: []
            }
        ]
    };

    const additionalProducts = [
        {
            category: 'pc',
            major: 'pc',
            name: 'PC Gaming Ryzen 5 7500F RTX 4060',
            price: 28900000,
            img: 'images/PC Esport Ryzen 5 5600G.jpg',
            desc: 'Cấu hình gaming tầm trung cho game Full HD, học tập và sáng tạo nội dung.',
            details: 'CPU: AMD Ryzen 5 7500F, 6 nhân 12 luồng\nGPU: GeForce RTX 4060 8GB\nRAM: 16GB DDR5\nLưu trữ: SSD NVMe 1TB\nBo mạch chủ: B650M\nNguồn: 650W\nẢnh minh họa; cấu hình và giá demo/tham khảo, cần xác nhận trước khi bán.'
        },
        {
            category: 'pc',
            major: 'pc',
            name: 'PC Học tập Core i5-12400 16GB',
            price: 16900000,
            img: 'images/pc-i5.jpg',
            desc: 'Máy tính học tập và làm việc văn phòng, có thể nâng cấp card đồ họa khi cần.',
            details: 'CPU: Intel Core i5-12400, 6 nhân 12 luồng\nĐồ họa tích hợp: Intel UHD Graphics 730\nRAM: 16GB DDR4\nLưu trữ: SSD NVMe 512GB\nBo mạch chủ: H610M\nNguồn: 550W\nẢnh minh họa; cấu hình và giá demo/tham khảo, cần xác nhận trước khi bán.'
        },
        {
            category: 'pc',
            major: 'pc',
            name: 'PC Workstation Ryzen 7 RTX 4070 SUPER',
            price: 52900000,
            img: 'images/G-VN Phantom i7-14700F  RTX 4070.jpg',
            desc: 'Máy trạm cho dựng hình, biên tập video và các dự án kỹ thuật cần GPU rời.',
            details: 'CPU: AMD Ryzen 7 7700, 8 nhân 16 luồng\nGPU: GeForce RTX 4070 SUPER 12GB\nRAM: 32GB DDR5\nLưu trữ: SSD NVMe 1TB\nBo mạch chủ: B650\nNguồn: 750W\nẢnh minh họa; cấu hình và giá demo/tham khảo, cần xác nhận trước khi bán.'
        },
        {
            category: 'it',
            major: 'it',
            name: 'CPU AMD Ryzen 5 5600',
            price: 2890000,
            img: 'images/AMD Ryzen 9600k.jpg',
            desc: 'Bộ xử lý 6 nhân phù hợp nâng cấp PC học tập, làm việc và chơi game phổ thông.',
            details: 'Socket: AM4\nNhân/luồng: 6 nhân / 12 luồng\nXung nhịp: 3.5GHz cơ bản, tối đa đến 4.4GHz\nTDP: 65W\nLưu ý: CPU không có đồ họa tích hợp; cần card đồ họa rời.\nẢnh minh họa; giá demo/tham khảo, cần xác nhận trước khi bán.'
        },
        {
            category: 'ai',
            major: 'ai',
            name: 'Card đồ họa GeForce RTX 4060 8GB',
            price: 9990000,
            img: 'images/GeForce RTX 5060 Ti 16G .jpg',
            desc: 'Card đồ họa phổ thông cho gaming Full HD, dựng hình và thử nghiệm các dự án AI nhỏ.',
            details: 'GPU: NVIDIA GeForce RTX 4060\nBộ nhớ: 8GB GDDR6\nGiao tiếp: PCI Express\nCổng xuất hình và kích thước tùy phiên bản của từng hãng.\nẢnh minh họa; giá demo/tham khảo, cần xác nhận đúng phiên bản trước khi bán.'
        },
        {
            category: 'it',
            major: 'it',
            name: 'RAM DDR4 32GB 3200MHz (2x16GB)',
            price: 1790000,
            img: 'images/ram-32gb.jpg',
            desc: 'Bộ RAM đôi 32GB dành cho đa nhiệm, lập trình và xử lý nhiều ứng dụng cùng lúc.',
            details: 'Dung lượng: 32GB (2 thanh 16GB)\nChuẩn: DDR4 UDIMM\nTốc độ tham khảo: 3200MHz\nNên kiểm tra bo mạch chủ và CPU để xác nhận khả năng tương thích.\nẢnh minh họa; giá demo/tham khảo, cần xác nhận trước khi bán.'
        },
        {
            category: 'it',
            major: 'it',
            name: 'SSD NVMe PCIe 4.0 1TB',
            price: 1990000,
            img: 'images/Ổ Cứng SSD Samsung.jpg',
            desc: 'Ổ cứng thể rắn dung lượng 1TB cho hệ điều hành, ứng dụng và thư viện game.',
            details: 'Dung lượng: 1TB\nChuẩn kết nối: M.2 NVMe PCIe 4.0\nTương thích ngược tùy bo mạch chủ\nTốc độ thực tế phụ thuộc model ổ và khe M.2 đang sử dụng.\nẢnh minh họa; giá demo/tham khảo, cần xác nhận trước khi bán.'
        },
        {
            category: 'it',
            major: 'it',
            name: 'Bo mạch chủ B550M Wi-Fi AM4',
            price: 2790000,
            img: 'images/mainboard.jpg',
            desc: 'Bo mạch chủ cỡ nhỏ cho cấu hình Ryzen AM4, có kết nối Wi-Fi tích hợp.',
            details: 'Socket: AM4\nChipset: B550\nKích thước: Micro-ATX\nHỗ trợ RAM DDR4 và khe M.2 NVMe\nWi-Fi, số khe cắm và cổng kết nối tùy phiên bản sản phẩm.\nẢnh minh họa; giá demo/tham khảo, cần xác nhận model và tương thích trước khi bán.'
        },
        {
            category: 'design',
            major: 'design',
            name: 'Màn hình IPS 24 inch Full HD 165Hz',
            price: 4290000,
            img: 'images/TẶNG KÈM MÀN HÌNH 24 Inch.jpg',
            desc: 'Màn hình tốc độ làm tươi cao cho gaming, học tập và làm việc đa cửa sổ.',
            details: 'Kích thước: 24 inch\nĐộ phân giải: Full HD 1920 x 1080\nTấm nền: IPS\nTần số quét tham khảo: 165Hz\nCổng kết nối và khả năng đồng bộ tùy model.\nẢnh minh họa; giá demo/tham khảo, cần xác nhận trước khi bán.'
        },
        {
            category: 'it',
            major: 'it',
            name: 'Bàn phím cơ 60% RGB Hot-swap',
            price: 890000,
            img: 'images/ban-phim.jpg',
            desc: 'Bàn phím nhỏ gọn tiết kiệm diện tích, phù hợp góc học tập và setup gaming.',
            details: 'Layout: 60%\nSwitch: cơ học, có thể thay nóng tùy phiên bản\nĐèn nền: RGB\nKết nối: USB\nẢnh minh họa; giá demo/tham khảo, kiểm tra layout và switch trước khi bán.'
        },
        {
            category: 'pc',
            major: 'pc',
            name: 'Chuột Gaming 6 nút 8000 DPI',
            price: 490000,
            img: 'images/chuot-gaming.jpg',
            desc: 'Chuột có dây cho chơi game và làm việc, hỗ trợ tùy chỉnh độ nhạy.',
            details: 'Kết nối: USB có dây\nSố nút: 6 nút\nDPI tối đa tham khảo: 8000\nPhần mềm và hiệu ứng đèn tùy phiên bản.\nẢnh minh họa; giá demo/tham khảo, cần xác nhận model trước khi bán.'
        },
        {
            category: 'pc',
            major: 'pc',
            name: 'Tai nghe Gaming Over-ear có Micro',
            price: 1290000,
            img: 'images/Tai nghe chụp tai Gaming .jpg',
            desc: 'Tai nghe chụp tai có micro cho học trực tuyến, họp nhóm và chơi game.',
            details: 'Thiết kế: over-ear\nDriver tham khảo: 50mm\nMicrophone tích hợp\nKết nối 3.5mm hoặc USB tùy phiên bản.\nẢnh minh họa; giá demo/tham khảo, cần xác nhận kết nối và model trước khi bán.'
        },
        {
            category: 'pc',
            major: 'pc',
            name: 'Lót chuột cỡ lớn 800 x 300 mm',
            price: 220000,
            imageId: 7915503,
            desc: 'Lót bàn cỡ lớn cho chuột và bàn phím, giúp giữ setup gọn gàng.',
            details: 'Kích thước tham khảo: 800 x 300 mm\nBề mặt vải, đế cao su chống trượt\nViền may chống sờn\nẢnh minh họa; giá demo/tham khảo, kích thước và màu sắc cần xác nhận trước khi bán.'
        },
        {
            category: 'pc',
            major: 'pc',
            name: 'Keo tản nhiệt CPU 4g',
            price: 180000,
            imageId: 28456610,
            desc: 'Keo tản nhiệt dùng khi lắp ráp hoặc bảo dưỡng bộ tản nhiệt CPU.',
            details: 'Khối lượng tham khảo: 4g\nDùng cho bề mặt tiếp xúc giữa CPU và đế tản nhiệt\nLàm sạch lớp keo cũ trước khi bôi lớp mới\nẢnh minh họa; giá demo/tham khảo, cần xác nhận thương hiệu và thông số trước khi bán.'
        },
        {
            category: 'it',
            major: 'it',
            name: 'Hub USB-C 6 trong 1 HDMI 4K',
            price: 790000,
            imageId: 30708285,
            desc: 'Hub mở rộng cổng kết nối cho máy tính, hỗ trợ màn hình ngoài và thiết bị USB.',
            details: 'Kết nối đầu vào: USB-C\nCổng tham khảo: HDMI, USB-A, USB-C PD, đầu đọc thẻ\nĐộ phân giải HDMI và công suất sạc phụ thuộc model.\nẢnh minh họa; giá demo/tham khảo, xác nhận tương thích thiết bị trước khi bán.'
        }
    ];

    const demoCatalogNote = 'Giá demo/tham khảo, không phải báo giá hiện hành. Ảnh mang tính minh họa và có thể không trùng chính xác model.';
    let idCounter = 1000;
    const standardProducts = Object.entries(majorProducts).flatMap(([major, items]) =>
        items.map((item, index) => {
            idCounter += 1;
            return {
                id: idCounter,
                category: item.category || 'pc',
                major: major,
                name: item.name,
                price: item.price,
                oldPrice: item.oldPrice || null,
                isBestSeller: Boolean(item.isBestSeller),
                isFlashSale: Boolean(item.isFlashSale),
                img: resolveProductImage(item.img, major, index, item.name),
                desc: item.desc,
                details: String(item.details || ''),
                isDemoPrice: Boolean(item.isDemoPrice),
                catalogAddition: false,
                reviews: Array.isArray(item.reviews) ? item.reviews : []
            };
        })
    );

    const newCatalogProducts = additionalProducts.map(item => {
        idCounter += 1;
        return {
            id: idCounter,
            category: item.category || 'pc',
            major: item.major,
            name: item.name,
            price: item.price,
            oldPrice: null,
            isBestSeller: false,
            isFlashSale: false,
            img: item.img ? resolveProductImage(item.img, item.major) : buildFreeProductImageUrl(item.imageId),
            desc: item.desc,
            details: `${item.details}\n\n${demoCatalogNote}`,
            isDemoPrice: true,
            catalogAddition: true,
            reviews: []
        };
    });

    return standardProducts.concat(newCatalogProducts);
}

function normalizeProductList(rawProducts) {
    if (!Array.isArray(rawProducts)) return [];

    const imageIndexesByMajor = {};
    return rawProducts
        .filter(p => p && typeof p === 'object' && p.name)
        .map((p, index) => {
            const numericId = Number(p.id) || (index + 1001);
            const price = Number(p.price) || 0;
            const oldPrice = Number(p.oldPrice) || null;
            const cat = String(p.category || 'pc').trim().toLowerCase();
            const maj = String(p.major || cat || 'it').trim().toLowerCase();
            const imageIndex = imageIndexesByMajor[maj] || 0;
            imageIndexesByMajor[maj] = imageIndex + 1;
            const image = resolveProductImage(p.img, maj, imageIndex, p.name);

            return {
                id: numericId,
                category: cat,
                major: maj,
                name: String(p.name || 'Sản phẩm PC & linh kiện PC'),
                price: price,
                oldPrice: oldPrice && oldPrice > price ? oldPrice : null,
                isBestSeller: Boolean(p.isBestSeller),
                isFlashSale: Boolean(p.isFlashSale),
                img: image,
                desc: p.desc || 'Sản phẩm PC và linh kiện PC chính hãng.',
                details: String(p.details || ''),
                isDemoPrice: Boolean(p.isDemoPrice),
                reviews: Array.isArray(p.reviews) ? p.reviews : []
            };
        });
}

function isOutOfScopeMobileDevice(product) {
    return /\b(laptop|notebook|macbook|iphone|ipad|smartphone|mobile phone|điện thoại|galaxy)\b/i.test(product.name || '');
}

const componentsList = buildDefaultProducts();

function mergeDefaultProductsForMissingMajors(rawProducts, includeNewCatalog = false) {
    const normalizedProducts = normalizeProductList(rawProducts);
    const mergedProducts = normalizedProducts.filter(product => !isOutOfScopeMobileDevice(product));
    const removedCount = normalizedProducts.length - mergedProducts.length;
    const majors = ['pc', 'it', 'network', 'electrical', 'ai', 'design'];
    let nextId = mergedProducts.reduce((maxId, product) => Math.max(maxId, product.id), 1000) + 1;
    let addedCount = 0;

    majors.forEach(major => {
        const hasMajorProducts = mergedProducts.some(product => product.major === major || product.category === major);
        if (hasMajorProducts) return;

        componentsList
            .filter(product => product.major === major && !product.catalogAddition)
            .forEach(defaultProduct => {
                if (mergedProducts.some(product => product.name === defaultProduct.name)) return;

                const product = { ...defaultProduct };
                if (mergedProducts.some(existing => existing.id === product.id)) {
                    product.id = nextId++;
                }
                mergedProducts.push(product);
                addedCount += 1;
            });
    });

    if (includeNewCatalog) {
        componentsList
            .filter(product => product.catalogAddition)
            .forEach(defaultProduct => {
                if (mergedProducts.some(product => product.name === defaultProduct.name)) return;

                const product = { ...defaultProduct };
                if (mergedProducts.some(existing => existing.id === product.id)) {
                    product.id = nextId++;
                }
                mergedProducts.push(product);
                addedCount += 1;
            });
    }

    return { products: mergedProducts, addedCount, removedCount };
}

function refreshCatalogProductImages(productList) {
    const defaultImages = new Map(
        componentsList
            .map(product => [product.name, product.img])
    );
    Object.entries(legacyProductImageByName).forEach(([name, image]) => {
        defaultImages.set(name, image);
    });

    return productList.map(product => {
        const defaultImage = defaultImages.get(product.name);
        if (!defaultImage || product.img === defaultImage) return product;
        return { ...product, img: defaultImage };
    });
}

let products;

try {
    const storageProductsJSON = localStorage.getItem('all_products');
    const storedProducts = storageProductsJSON ? JSON.parse(storageProductsJSON) : [];
    const validProducts = normalizeProductList(storedProducts);

    // Nếu dữ liệu cũ chưa có đa dạng ngành học hoặc thiếu sản phẩm, cập nhật lại bộ sản phẩm mới
    if (validProducts.length >= 20) {
        products = validProducts;
    } else {
        products = componentsList;
        localStorage.setItem('all_products', JSON.stringify(products));
    }
} catch (error) {
    products = componentsList;
    localStorage.setItem('all_products', JSON.stringify(products));
}

products = refreshCatalogProductImages(mergeDefaultProductsForMissingMajors(products).products);
localStorage.setItem('all_products', JSON.stringify(products));

console.log('✅ DANH SÁCH PC & LINH KIỆN PC ĐÃ TẢI (' + products.length + ' sản phẩm)');