const rawData = `
28 - Jeong You-Jeong | https://vuotnhanh.com/eI5m
Âm Dương Quái Đàm - Thiên Hạ Bá Xướng | https://vuotnhanh.com/x9l3
Âm Gian Thần Thám - Đạo Môn Lão Cửu | https://vuotnhanh.com/BAZn
Bách Hóa Giấc Mơ Của Ngài Dollargut - Lee Miye | https://vuotnhanh.com/ZuOu
Bác Sĩ Dịch Bệnh - Ngõa Lực | https://vuotnhanh.com/426L
Bá Võ - Khai Hoang | https://vuotnhanh.com/M3Cf
Bảo Ngươi Làm Trò Chơi Ngươi Lại Làm Video CG - Tiềm Thủy Đích Oa Ba | https://vuotnhanh.com/pFBW
Bảy Vị Sư Tỷ Tuyệt Sắc Của Ta - Lạp Mỗ Ca | https://vuotnhanh.com/RLtb
Bạch Viên Khách Sạn - Liệp Y Dương | https://vuotnhanh.com/KhGj
Bắt Đầu Đánh Dấu Hoang Cổ Thánh Thể - J Thần | https://vuotnhanh.com/AotI
Bắt Đầu Nạp Tiền Một Tỷ - Tiểu Tiểu Yêu Tiên | https://vuotnhanh.com/fkE3
Bắt Đầu Quá Mạnh Làm Sao Bây Giờ - Phạm Thần | https://vuotnhanh.com/2jiY
Bắt Đầu Từ Hỗn Độn Thể - Tiên Nữ Xuyên Liễu Bàn Thứ | https://vuotnhanh.com/Pa4u
Bậc Thầy Phong Thủy - Đào Hoa Độ | https://vuotnhanh.com/3c2d
Bệnh Viện Số 444 - Hắc Sắc Hỏa Chủng | https://vuotnhanh.com/Cddv
Bói Quẻ Trúng Đội Hình Sự - Thập Lý Thanh Hoan | https://vuotnhanh.com/IuUt
Bóng Tối Trỗi Dậy - Susan Cooper | https://vuotnhanh.com/IrUH
Bột Mì Vĩnh Cửu - Alexander Romanovich Belyaev | https://vuotnhanh.com/RX8C
Càn Khôn Kiếm Thần - Trần Sơn | https://vuotnhanh.com/Kz1K
Cái Nguyền Rủa Này Thật Quá Tuyệt Vời - Hành Giả Hữu Tam | https://vuotnhanh.com/fne2
Câu Lạc Bộ Thiên Tài - Thành Thành Dữ Thiền | https://vuotnhanh.com/44zB
Cậu Cả Tu Chân - Vũ Hạ Đích Hảo Đại | https://vuotnhanh.com/22xJ
Chân Tướng Suy Luận Sư: Phá Kính - Hồ Diên Vân | https://vuotnhanh.com/DjHj
Chân Tướng Suy Lý Sư Thiện Biến - Hô Diên Vân | https://vuotnhanh.com/90ql
Chết Trên Sao Hỏa - Thiên Thụy Thuyết Phù | https://vuotnhanh.com/TXfD
Chung Cư Địa Ngục - Hắc Sắc Hỏa Chủng | https://vuotnhanh.com/3xWk
Cổ Mộ Mật Mã - Ngũ Nhất Thư | https://vuotnhanh.com/xhBF
Cỗ Máy Thời Gian - Herbert George Wells | https://vuotnhanh.com/2QvZ
Cuộc Sống Tốt Đẹp Của Tôi - Cửu Lộ Phi Hương | https://vuotnhanh.com/r6fE
Cục Quản Lý Truyền Thuyết -  Sát Trùng Đội Đội Viên | https://vuotnhanh.com/rWII
Dân Gian Quỷ Văn Thực Lục 2 - La Tiều Sâm | https://vuotnhanh.com/cfX0
Dân Gian Quỷ Văn Thực Lục - La Tiều Sâm | https://vuotnhanh.com/tIE0
Đại Y Lăng Nhiên - Chí Điểu Thôn | https://vuotnhanh.com/OKCJ
Đạo Sĩ Không Dễ Chọc - Khốn Đích Thụy Bất Trứ | https://vuotnhanh.com/mRc0
Địa Cầu Lang Thang - Lưu Từ Hân | https://vuotnhanh.com/isLq
Hàng Xóm Của Tôi Là Yêu Quái - Thiên Hạ Bá Xướng | https://vuotnhanh.com/pz6K
Hầu Đại Lợi: Ký Sự Hình Trinh (1-5) - Tiểu Kiều Lão Thụ | https://vuotnhanh.com/c8UY
Lão Tăng Tu Phật - Bất Dĩ Đạo Nhân | https://vuotnhanh.com/BjRH
Mao Sơn Hậu Duệ - Đại Lực Kim Cương Chưởng | https://vuotnhanh.com/ZiVW
Ma Y Thần Toán Tử - Kỵ Mã Điếu Ngư | https://vuotnhanh.com/Nww4
Mật Mã Chung Nam Sơn - Vu Đồng | https://vuotnhanh.com/9qQC
Miêu Cương Cổ Sự 1 - Nam Vô Cà Sa Lý Khoa Phật | https://vuotnhanh.com/QbSi
Miêu Cương Cổ Sự 2 - Nam Vô Cà Sa Lý Khoa Phật | https://vuotnhanh.com/8hXd
Miêu Cương Đạo Sự - Nam Vô Cà Sa Lý Khoa Phật | https://vuotnhanh.com/SkDG
Ngô Thừa Ân Tróc Yêu Ký 1 - Mã Bá Dung | https://vuotnhanh.com/Nd4n
Ngô Thừa Ân Tróc Yêu Ký 2 - Mã Bá Dung | https://vuotnhanh.com/t7Jf
Người Sống Cấm Kỵ - Đạo Môn Cửu Đương Gia | https://vuotnhanh.com/w4UJ
Những Năm Làm Thầy Phong Thủy Giới Showbiz - Khổ Qua Xào Cua Hoa | https://vuotnhanh.com/bWHm
Những Năm Tháng Tôi Làm Người Chim - Thôi Tẩu Triệu | https://vuotnhanh.com/G4qJ
Những Năm Tháng Tôi Làm Thầy Âm Dương - Thôi Tẩu Triệu | https://vuotnhanh.com/PVDi
Răng Của Dòng Sông - Sử Mại | https://vuotnhanh.com/P8va
Tân Kỷ Nguyên Linh Khí - Ái Cật Lạt Kê Phấn | https://vuotnhanh.com/rFU1
Thầy Xăm Âm Dương - Mặc Đại Tiên Sinh | https://vuotnhanh.com/hkaQ
Tiệm Quan Tài Số 44 - Trùng Hạ Nguyệt Bán | https://vuotnhanh.com/A8IO
Tôi Đọc Sách Ít, Bạn Đừng Lừa Tôi – Mã Bá Dung | https://vuotnhanh.com/cREZ
Tương Tây Cản Thi Quỷ Sự 1: Nghênh Hỷ Thần - Vu Môn Lão Cửu | https://vuotnhanh.com/Y9Hi
Tương Tây Cản Thi Quỷ Sự 2: Tạo Súc - Vu Môn Lão Cửu | https://vuotnhanh.com/wQMa
Võng Lượng Chi Hạp - Kyogoku Natsuhiko | https://vuotnhanh.com/yg4B
Vườn Địa Đàng Đầu Tiên Của Phòng Tư Kỳ - Lâm Dịch Hàm | https://vuotnhanh.com/TEmn
Thành Phố Câm Lặng - Mã Bá Dung | https://vuotnhanh.com/hbx2
Thanh Nang Thi Y - Lỗ Ban Thước | https://vuotnhanh.com/Hwsc
Kiếm Lai - Phong Hỏa Hí Chư Hầu | https://vuotnhanh.com/XiAI
Tróc Cổ Ký - Nam Vô Cà Sa Lý Khoa Phật | https://vuotnhanh.com/tJMz
Ngõa Miêu - Cát Lượng | https://vuotnhanh.com/0Sbw
Đại Tần Đế Quốc - Tôn Hạo Huy | https://vuotnhanh.com/9DPB
Âm Dương Lý Đại Nhân - Ám Tu La | https://vuotnhanh.com/i2Bv
Tiểu Đạo Sĩ Trong Thành - Ngải Hàn | https://vuotnhanh.com/4ws5
Vay Mệnh Mà Sống - Thạch Nhất Phong | https://vuotnhanh.com/5iCh
Tử Chú Đảo - Hắc Sắc Hỏa Chủng | https://vuotnhanh.com/UALR
Truyền Kỳ Cáp Bổng - Cửu Bả Đao | https://vuotnhanh.com/Huw6
Những Đứa Con Của Thời Gian - Adrian Tchaikovsky | https://vuotnhanh.com/SbfV
Hung Trạch Bút Ký Trọn Bộ - Nhị Thập Tam | https://iili.io/ozKdMYJ.jpg
Tử Thư Tây Hạ - Cố Phi Ngư | https://vuotnhanh.com/rNz1
Đệ Tam Trọng Nhân Cách - Thường Thư Hân | https://vuotnhanh.com/R6Fd
Đại Bát Hầu - Giáp Ngư Bất Thị Quy | https://vuotnhanh.com/t1o2
Bộ Ba Trọng Án - Không Thành | https://vuotnhanh.com/CRbz
Nhập Liệm Sư - Đạo Môn Lão Cửu | https://vuotnhanh.com/Cdso
Oán Khí Tràng Linh - Vĩ Ngư | https://vuotnhanh.com/oFtf
Tuyết Trung Hãn Đao Hành - Phong Hỏa Hí Chư Hầu | https://vuotnhanh.com/5lVH
Mô Kim Quyết: Quỷ Môn Thiên Sư - Thiên Hạ Bá Xướng | https://vuotnhanh.com/za8m
Cổ Miếu Cấm Địa - Tương Tây Quỷ Vương | https://vuotnhanh.com/vNV7
Những Năm Tháng Tôi Bán Phật Bài Ở Thái Lan - Quỷ Điếm Chủ | https://vuotnhanh.com/f0n0
Thanh Vi Ngự Tà Lục - Đại Lực Kim Cương Chưởng | https://vuotnhanh.com/ids0
Hàn Môn Quỷ Tướng - Từ Vô Lượng | https://vuotnhanh.com/H943
Thập Mỹ Đồ - Quả Nhân Hữu Miêu | https://vuotnhanh.com/0sZM
Tàng Phong - Lữ Tranh | https://vuotnhanh.com/OT6Z
Vị Tiên Nhân Này Quá Đứng Đắn - Ngôn Quy Chính Truyện | https://vuotnhanh.com/CDSY
Bên Phải Sông Ngạch Nhĩ Cổ Nạp - Trì Tử Kiến | https://vuotnhanh.com/bc6G
Màn Sương Biển (The Haar) - David Sodergren | 
Phong Sinh Thủy Khởi - Đạo Môn Lão Cửu | https://vuotnhanh.com/zMvb
Linh Cảnh Hành Giả - Mại Báo Tiểu Lang Quân | https://vuotnhanh.com/E8wL
Đích Mẫu Tại Thượng - Triều Vân Tử | https://vuotnhanh.com/MFh8
Luyện Hồn Pháp Tắc - Đạo Môn Lão Cửu | https://vuotnhanh.com/vK0i
Giải Mã Tam Quốc - Tống Kiệt | https://vuotnhanh.com/wK2m
Nông Gia Lạc Của Sơn Thần - Thỏ Nhĩ Tề | https://vuotnhanh.com/BMg5
Hắc Oa - Thường Thư Hân | https://vuotnhanh.com/QM1s
`;

// 1. Tách dữ liệu & tách tên sách / tác giả để làm nổi bật phân cấp chữ
const books = rawData
    .trim()
    .split('\n')
    .map(line => {
        const [rawName = '', rawLink = ''] = line.split('|').map(item => item.trim());
        const separatorMatch = rawName.match(/\s[-–—]\s/);
        let title = rawName;
        let author = '';

        if (separatorMatch) {
            const idx = separatorMatch.index;
            title = rawName.slice(0, idx).trim();
            author = rawName.slice(idx + separatorMatch[0].length).trim();
        }

        return {
            fullName: rawName,
            title,
            author,
            link: rawLink
        };
    })
    .sort((a, b) => a.fullName.localeCompare(b.fullName, 'vi', { sensitivity: 'base' }));

// 2. Cấu hình phân trang: 2 cột x 10 sách = 20 sách / trang
const ITEMS_PER_COLUMN = 10;
const COLUMNS_PER_PAGE = 2;
const BOOKS_PER_PAGE = ITEMS_PER_COLUMN * COLUMNS_PER_PAGE;

const STORAGE_KEYS = {
    theme: 'book_shelf_theme_v1'
};

const ALPHABET = [
    'A', 'B', 'C', 'D', 'Đ', 'E', 'G', 'H', 'I', 'K', 'L',
    'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Y'
];

function normalizeInitialLetter(text) {
    const first = (text || '').trim().charAt(0);
    if (!first) return '';
    if (/[đĐ]/.test(first)) return 'Đ';
    const base = first
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase();
    return /[0-9]/.test(base) ? '#' : base;
}

let activeLetter = 'ALL';
let filteredBooks = [...books];
let currentPage = 1;

const gridElement = document.getElementById('bookGrid');
const paginationElement = document.getElementById('pagination');
const searchBox = document.getElementById('searchBox');

let letterBarElement = null;
let themeToggleBtn = null;

function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    if (themeToggleBtn) {
        themeToggleBtn.textContent = isDark ? '☀️ Sáng' : '🌙 Tối';
        themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    }
    try {
        localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
        // Bỏ qua nếu trình duyệt chặn storage
    }
}

function ensureToolbar() {
    if (!searchBox?.parentNode || letterBarElement) return;

    const heading = document.querySelector('h2');
    if (heading && !document.getElementById('themeToggleBtn')) {
        heading.classList.add('header-row');
        const titleSpan = document.createElement('span');
        titleSpan.innerHTML = heading.innerHTML;
        heading.innerHTML = '';

        themeToggleBtn = document.createElement('button');
        themeToggleBtn.type = 'button';
        themeToggleBtn.id = 'themeToggleBtn';
        themeToggleBtn.className = 'toolbar-btn';
        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
            applyTheme(nextTheme);
        });

        heading.appendChild(titleSpan);
        heading.appendChild(themeToggleBtn);
    }

    letterBarElement = document.createElement('div');
    letterBarElement.className = 'letter-bar';
    letterBarElement.setAttribute('aria-label', 'Lọc sách theo chữ cái');

    letterBarElement.appendChild(createLetterButton('ALL', 'Tất cả'));
    ['#', ...ALPHABET].forEach(letter => {
        letterBarElement.appendChild(createLetterButton(letter, letter));
    });

    searchBox.parentNode.insertBefore(letterBarElement, searchBox.nextSibling);

    const savedTheme = (() => {
        try {
            return localStorage.getItem(STORAGE_KEYS.theme);
        } catch {
            return null;
        }
    })();
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
}

function createLetterButton(value, label) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `letter-btn ${value === activeLetter ? 'active' : ''}`;
    btn.dataset.letter = value;
    btn.textContent = label;
    btn.addEventListener('click', () => {
        activeLetter = value;
        letterBarElement?.querySelectorAll('.letter-btn').forEach(el => {
            el.classList.toggle('active', el.dataset.letter === activeLetter);
        });
        applyFilters();
    });
    return btn;
}

function ensureMetaElement() {
    let meta = document.getElementById('resultMeta');
    if (!meta && paginationElement?.parentNode) {
        let footerBar = paginationElement.parentElement;
        if (!footerBar.classList.contains('footer-bar')) {
            footerBar = document.createElement('div');
            footerBar.className = 'footer-bar';
            paginationElement.parentNode.insertBefore(footerBar, paginationElement);
            footerBar.appendChild(paginationElement);
        }

        meta = document.createElement('div');
        meta.id = 'resultMeta';
        meta.className = 'result-meta';
        footerBar.appendChild(meta);
    }
    return meta;
}

function createBookItem(book, overallIndex) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'book-item';

    const indexSpan = document.createElement('span');
    indexSpan.className = 'book-index';
    indexSpan.textContent = `${overallIndex}.`;
    itemDiv.appendChild(indexSpan);

    const titleSpan = document.createElement('span');
    titleSpan.className = 'book-title';
    titleSpan.title = book.fullName;

    titleSpan.appendChild(document.createTextNode(book.title));
    if (book.author) {
        const authorSpan = document.createElement('span');
        authorSpan.className = 'book-author';
        authorSpan.textContent = ` - ${book.author}`;
        titleSpan.appendChild(authorSpan);
    }
    itemDiv.appendChild(titleSpan);

    if (book.link && book.link !== '#') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'download-btn';
        btn.textContent = 'Tải Xuống';
        btn.addEventListener('click', () => {
            window.open(book.link, '_blank', 'noopener,noreferrer');
        });
        itemDiv.appendChild(btn);
    } else {
        const noLink = document.createElement('span');
        noLink.className = 'no-link';
        noLink.textContent = 'Chưa có link';
        itemDiv.appendChild(noLink);
    }

    return itemDiv;
}

function getPageItems(totalPages, current) {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = [1];
    const start = Math.max(2, current - 1);
    const end = Math.min(totalPages - 1, current + 1);

    if (start > 2) pages.push('...');
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push('...');
    pages.push(totalPages);

    return pages;
}

function renderPagination() {
    paginationElement.innerHTML = '';
    const totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);
    if (totalPages <= 1) return;

    const goToPage = (page) => {
        currentPage = page;
        renderPage(currentPage, true);
    };

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '«';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
    paginationElement.appendChild(prevBtn);

    getPageItems(totalPages, currentPage).forEach(item => {
        if (item === '...') {
            const dots = document.createElement('span');
            dots.className = 'page-ellipsis';
            dots.textContent = '…';
            paginationElement.appendChild(dots);
            return;
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `page-btn ${item === currentPage ? 'active' : ''}`;
        btn.textContent = String(item);
        btn.addEventListener('click', () => goToPage(item));
        paginationElement.appendChild(btn);
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'page-btn';
    nextBtn.textContent = '»';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => goToPage(currentPage + 1));
    paginationElement.appendChild(nextBtn);
}

function renderPage(page = 1, shouldScroll = false) {
    ensureToolbar();
    gridElement.innerHTML = '';
    const metaEl = ensureMetaElement();

    const total = filteredBooks.length;
    const totalPages = Math.max(1, Math.ceil(total / BOOKS_PER_PAGE));
    currentPage = Math.min(Math.max(1, page), totalPages);

    const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;
    const pageBooks = filteredBooks.slice(startIndex, startIndex + BOOKS_PER_PAGE);

    if (metaEl) {
        if (total === 0) {
            metaEl.textContent = 'Hiển thị 0 kết quả';
        } else {
            const endIndex = startIndex + pageBooks.length;
            const filterNote = activeLetter !== 'ALL' ? ` • Chữ ${activeLetter}` : '';
            metaEl.textContent = `Hiển thị ${startIndex + 1}–${endIndex} / ${total} sách${filterNote} (Trang ${currentPage}/${totalPages})`;
        }
    }

    if (pageBooks.length === 0) {
        gridElement.innerHTML = '<div class="empty-state">Không tìm thấy sách phù hợp.</div>';
        paginationElement.innerHTML = '';
        return;
    }

    for (let colIdx = 0; colIdx < COLUMNS_PER_PAGE; colIdx++) {
        const colStart = colIdx * ITEMS_PER_COLUMN;
        const colBooks = pageBooks.slice(colStart, colStart + ITEMS_PER_COLUMN);
        if (colBooks.length === 0) continue;

        const colDiv = document.createElement('div');
        colDiv.className = 'book-column';

        colBooks.forEach((book, idx) => {
            const overallIndex = startIndex + colStart + idx + 1;
            colDiv.appendChild(createBookItem(book, overallIndex));
        });

        gridElement.appendChild(colDiv);
    }

    renderPagination();

    if (shouldScroll) {
        gridElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function applyFilters() {
    const keyword = (searchBox?.value || '').trim().toLowerCase();

    filteredBooks = books.filter(book => {
        const matchKeyword = !keyword || book.fullName.toLowerCase().includes(keyword);
        const matchLetter = activeLetter === 'ALL' || normalizeInitialLetter(book.title) === activeLetter;
        return matchKeyword && matchLetter;
    });

    currentPage = 1;
    renderPage(currentPage, false);
}

function filterBooks() {
    applyFilters();
}

// Khởi chạy lần đầu
renderPage(currentPage, false);

