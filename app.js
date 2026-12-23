/* ==========================================================================
   KHO DÂY PET NHÀ VƯỜN — Interactive Catalog, Calculator, Lightbox & Order
   Chỉnh số điện thoại, Zalo hoặc link Google Sheet Webhook tại SHOP_CONFIG
   ========================================================================== */

const SHOP_CONFIG = {
  brandName: 'Kho Dây PET Nhà Vườn',
  phoneDisplay: '0392.010.455',
  phoneRaw: '0392010455',
  zaloUrl: 'https://zalo.me/0392010455',
  // API nhận đơn trên Vercel (tự chuyển tiếp bảo mật về Google Sheets qua biến môi trường GOOGLE_SHEET_WEBHOOK_URL)
  orderApiUrl: '/api/order'
};

/* Toàn bộ 6 cỡ dây thực tế tại kho */
const PRODUCTS = [
  {
    id: '1.5li',
    size: '1.5 li',
    thicknessPx: 3,
    badge: { text: 'Cuộn to 4.000m', cls: 'p-badge--rec' },
    image: 'images/real-15li.jpg',
    imageCaption: 'Ảnh thật sợi 1.5 li mảnh dẻo đặt trên tay — cuộn to siêu dài 4.000m (~120đ/m).',
    weight: 'Cuộn to',
    lengthM: 4000,
    load: 'Khoảng 150kg',
    coilPrice: 480000,
    perMeter: '~120đ/m',
    featured: false,
    uses: 'Chuyên buộc thân cây, chằng nhẹ, đan ô lưới, căng lưới chống chim, trang trại cần số lượng mét cực lớn.',
    variants: [
      { key: '1.5li-full', label: 'Dây 1.5 li — Nguyên cuộn to (4.000m)', price: 480000, freeShip: true },
      { key: '1.5li-half', label: 'Dây 1.5 li — Nửa cuộn (2.000m)', price: 300000, freeShip: false }
    ],
    retailNote: 'Có bán nửa cuộn 2.000m giá 300.000đ'
  },
  {
    id: '2.0li',
    size: '2.0 li',
    thicknessPx: 4.2,
    badge: { text: 'Mới về kho', cls: 'p-badge--new' },
    image: 'images/real-20li.jpg',
    imageCaption: 'Ảnh thật sợi 2.0 li trên tay bên cuộn 10kg — dài 2.200m chỉ 419k bao ship.',
    weight: '10kg',
    lengthM: 2200,
    load: 'Tải nhẹ – vừa',
    coilPrice: 419000,
    perMeter: '~190đ/m',
    featured: false,
    uses: 'Đan ô giàn bầu bí mướp, cột cuống trái sầu riêng/mít/bưởi, buộc dây tiêu vào trụ, treo cây trong nhà màng.',
    variants: [
      { key: '2.0li-full', label: 'Dây 2.0 li — Nguyên cuộn 10kg (2.200m)', price: 419000, freeShip: true }
    ],
    retailNote: 'Chỉ bán nguyên cuộn 10kg (419k bao ship · ~190đ/m)'
  },
  {
    id: '2.5li',
    size: '2.5 li',
    thicknessPx: 5.5,
    badge: { text: 'Bán chạy nhất', cls: 'p-badge--hot' },
    image: 'images/real-25li.jpg',
    imageCaption: 'Ảnh thật sợi 2.5 li đặt trên tay bên cuộn 10kg — dài 1.500m, chịu lực 250kg (bán chạy nhất).',
    weight: '10kg',
    lengthM: 1500,
    load: 'Chịu 250kg',
    coilPrice: 419000,
    perMeter: '~280đ/m',
    featured: true,
    uses: 'Làm giàn bầu, mướp, bí, khổ qua, dưa leo, căng lưới rào gà vịt, quây vườn. Dài nhất nhóm 3 cỡ có kiểm tải.',
    variants: [
      { key: '2.5li-full', label: 'Dây 2.5 li — Nguyên cuộn 10kg (1.500m)', price: 419000, freeShip: true },
      { key: '2.5li-100m', label: 'Dây 2.5 li — Cắt lẻ 100m', price: 99000, freeShip: false },
      { key: '2.5li-200m', label: 'Dây 2.5 li — Cắt lẻ 200m', price: 150000, freeShip: false },
      { key: '2.5li-300m', label: 'Dây 2.5 li — Cắt lẻ 300m', price: 190000, freeShip: false },
      { key: '2.5li-500m', label: 'Dây 2.5 li — Cắt lẻ 500m', price: 250000, freeShip: false },
      { key: '2.5li-750m', label: 'Dây 2.5 li — Nửa cuộn 750m', price: 300000, freeShip: false }
    ],
    retailOptions: [
      { key: '2.5li-100m', short: '100m · 99k' },
      { key: '2.5li-200m', short: '200m · 150k' },
      { key: '2.5li-300m', short: '300m · 190k' },
      { key: '2.5li-500m', short: '500m · 250k' },
      { key: '2.5li-750m', short: '750m · 300k' }
    ]
  },
  {
    id: '3.0li',
    size: '3.0 li',
    thicknessPx: 6.8,
    badge: { text: 'Chuyên làm giàn', cls: 'p-badge--rec' },
    image: 'images/real-30li.jpg',
    imageCaption: 'Ảnh thật sợi 3.0 li đặt trên tay bên cuộn 10kg — dài 1.000m, chịu lực 300kg.',
    weight: '10kg',
    lengthM: 1000,
    load: 'Chịu 300kg',
    coilPrice: 419000,
    perMeter: '~420đ/m',
    featured: false,
    uses: 'Làm giàn chanh dây, giàn nho, gấc, su su, dây khung giàn rau leo, néo chống đổ chuối/đu đủ, dây phơi đồ.',
    variants: [
      { key: '3.0li-full', label: 'Dây 3.0 li — Nguyên cuộn 10kg (1.000m)', price: 419000, freeShip: true },
      { key: '3.0li-100m', label: 'Dây 3.0 li — Cắt lẻ 100m', price: 110000, freeShip: false },
      { key: '3.0li-200m', label: 'Dây 3.0 li — Cắt lẻ 200m', price: 170000, freeShip: false },
      { key: '3.0li-300m', label: 'Dây 3.0 li — Cắt lẻ 300m', price: 210000, freeShip: false },
      { key: '3.0li-500m', label: 'Dây 3.0 li — Nửa cuộn 500m', price: 300000, freeShip: false }
    ],
    retailOptions: [
      { key: '3.0li-100m', short: '100m · 110k' },
      { key: '3.0li-200m', short: '200m · 170k' },
      { key: '3.0li-300m', short: '300m · 210k' },
      { key: '3.0li-500m', short: '500m · 300k' }
    ]
  },
  {
    id: '3.5li',
    size: '3.5 li',
    thicknessPx: 8.2,
    badge: { text: 'Chịu tải nặng', cls: 'p-badge--rec' },
    image: 'images/real-35li.jpg',
    imageCaption: 'Ảnh thật sợi 3.5 li to chắc trên tay — cuộn 10kg dài 750m, chịu lực 350kg.',
    weight: '10kg',
    lengthM: 750,
    load: 'Chịu 350kg',
    coilPrice: 419000,
    perMeter: '~560đ/m',
    featured: false,
    uses: 'Giàn rộng nhịp cọc xa, giằng cành sầu riêng, néo trụ tiêu, khung đỡ cành thanh long, đầm tôm, hàng rào rẫy.',
    variants: [
      { key: '3.5li-full', label: 'Dây 3.5 li — Nguyên cuộn 10kg (750m)', price: 419000, freeShip: true },
      { key: '3.5li-100m', label: 'Dây 3.5 li — Cắt lẻ 100m', price: 120000, freeShip: false },
      { key: '3.5li-200m', label: 'Dây 3.5 li — Cắt lẻ 200m', price: 190000, freeShip: false },
      { key: '3.5li-300m', label: 'Dây 3.5 li — Cắt lẻ 300m', price: 240000, freeShip: false },
      { key: '3.5li-375m', label: 'Dây 3.5 li — Nửa cuộn 375m', price: 310000, freeShip: false }
    ],
    retailOptions: [
      { key: '3.5li-100m', short: '100m · 120k' },
      { key: '3.5li-200m', short: '200m · 190k' },
      { key: '3.5li-300m', short: '300m · 240k' },
      { key: '3.5li-375m', short: '375m · 310k' }
    ]
  },
  {
    id: '5.0li',
    size: '5.0 li',
    thicknessPx: 11,
    badge: { text: 'To nhất kho · Mới về', cls: 'p-badge--new' },
    image: 'images/real-50li.jpg',
    imageCaption: 'Ảnh thật sợi 5.0 li to nhất kho (kèm đầu cắt đặc ruột) — cuộn 10kg dài 400m làm khung chịu tải cực nặng.',
    weight: '10kg',
    lengthM: 400,
    load: 'Siêu chịu tải',
    coilPrice: 419000,
    perMeter: '~1.050đ/m',
    featured: false,
    uses: 'Dây khung chính chịu lực cực lớn, giằng cành sầu riêng lâu năm mùa bão, khung giàn chanh dây/thanh long quy mô lớn.',
    variants: [
      { key: '5.0li-full', label: 'Dây 5.0 li — Nguyên cuộn 10kg (400m)', price: 419000, freeShip: true }
    ],
    retailNote: 'Sợi to độc quyền tại kho — nguyên cuộn 10kg 419k bao ship'
  }
];

/* Flatten all selectable order variants */
const ALL_VARIANTS = PRODUCTS.flatMap((p) => p.variants);
const VARIANT_MAP = Object.fromEntries(ALL_VARIANTS.map((v) => [v.key, v]));

/* Format VND helper */
function formatVND(amount) {
  return amount.toLocaleString('vi-VN') + 'đ';
}

/* ==========================================================================
   1. RENDER 6 PRODUCT CARDS + COIL/RETAIL MODE SWITCH
   ========================================================================== */
let currentPricingMode = 'coil';

function renderProductCards() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map((p) => {
    const isRetail = currentPricingMode === 'retail';
    const hasRetail = Array.isArray(p.retailOptions);
    const defaultVariantKey = p.variants[0].key;

    let priceBlockHtml = '';
    if (!isRetail) {
      priceBlockHtml = `
        <div class="price-main-row">
          <span class="price-main">${formatVND(p.coilPrice)}</span>
          <span class="price-unit">${p.weight === '10kg' ? 'Cuộn 10kg · Bao ship' : 'Cuộn to · Bao ship'}</span>
        </div>
        <div class="price-meta">
          <span>Tính ra chỉ <strong>${p.perMeter}</strong></span>
          <span>${hasRetail ? 'Có cắt lẻ từ ' + p.retailOptions[0].short.split('·')[1].trim() : p.id === '1.5li' ? 'Nửa cuộn: 300k' : 'Nguyên cuộn 10kg'}</span>
        </div>
      `;
    } else if (hasRetail) {
      priceBlockHtml = `
        <div class="price-main-row">
          <span class="price-main">Từ ${formatVND(p.variants[1].price)}</span>
          <span class="price-unit">/ 100 mét lẻ</span>
        </div>
        <div class="retail-pills">
          ${p.retailOptions
            .map(
              (opt) =>
                `<button type="button" class="retail-pill" data-select-variant="${opt.key}" title="Chọn ${opt.short}">${opt.short}</button>`
            )
            .join('')}
        </div>
      `;
    } else {
      priceBlockHtml = `
        <div class="price-main-row">
          <span class="price-main">${formatVND(p.coilPrice)}</span>
          <span class="price-unit">Nguyên cuộn bao ship</span>
        </div>
        <div class="price-meta">
          <span>${p.retailNote}</span>
        </div>
      `;
    }

    return `
      <article class="product-card ${p.featured ? 'product-card--featured' : ''}">
        <div class="product-card__media lightbox-trigger" data-src="${p.image}" data-caption="${p.imageCaption}">
          <img src="${p.image}" alt="Ảnh chụp thật dây nhựa PET đặc ruột ${p.size} đặt trên tay tại kho" loading="lazy" />
          <div class="product-card__badges">
            <span class="p-badge ${p.badge.cls}">${p.badge.text}</span>
            <span class="p-badge p-badge--real">Ảnh kho thật</span>
          </div>
          <div class="product-card__size-bar">
            <span class="wire-gauge">
              <span class="wire-gauge__line" style="height: ${p.thicknessPx}px;"></span>
              <span>Độ dày ${p.size}</span>
            </span>
            <span>Bấm xem rõ</span>
          </div>
        </div>

        <div class="product-card__body">
          <div class="product-card__top">
            <h3 class="product-card__title">Dây PET ${p.size}</h3>
            <span class="product-card__load">${p.load}</span>
          </div>

          <div class="product-card__specs">
            <div>
              <span>Chiều dài / cuộn</span>
              <strong>${p.lengthM.toLocaleString('vi-VN')} mét</strong>
            </div>
            <div>
              <span>Quy cách cuộn</span>
              <strong>${p.weight} · Đen bóng</strong>
            </div>
          </div>

          <p class="product-card__uses">${p.uses}</p>

          <div class="product-card__price-box">
            ${priceBlockHtml}
          </div>

          <div class="product-card__actions">
            <button type="button" class="btn ${p.featured ? 'btn--primary' : 'btn--forest'} btn--md btn--full" data-select-variant="${defaultVariantKey}">
              Chọn đặt cuộn ${p.size} (${formatVND(p.coilPrice)})
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  bindLightboxTriggers();
}

/* ==========================================================================
   2. FARM WIRE CALCULATOR
   ========================================================================== */
const CALC_MATRIX = {
  'bau-muop': {
    title: 'Giàn bầu, bí, mướp, khổ qua, dưa leo',
    recommendations: {
      small: {
        headline: 'Khuyên dùng: 1 cuộn lẻ 200–300m hoặc 1 cuộn 2.5 li',
        desc: 'Vườn gia đình nhỏ cần 200–300m dây 2.5 li (chịu 250kg). Nếu tính làm thêm vụ sau hoặc rào vườn, lấy luôn nguyên cuộn 1.500m rẻ gần gấp 4 lần.',
        items: [{ key: '2.5li-full', qty: 1 }],
        saveText: 'Mua lẻ 100m tốn 99k (990đ/m). Lấy nguyên cuộn 1.500m chỉ 419k (~280đ/m) — dư dùng cả vụ này lẫn vụ sau!'
      },
      medium: {
        headline: 'Combo chuẩn 1 sào: 1 cuộn 2.5 li (1.500m)',
        desc: '1 cuộn 2.5 li dài 1.500m vừa đủ kéo khung vừa đan ô giàn mướp, bầu bí khoảng 1 sào rất gọn gàng.',
        items: [{ key: '2.5li-full', qty: 1 }],
        saveText: 'Tiết kiệm tới 1.066.000đ so với việc mua lẻ từng bó 100m (99k/bó) · Miễn phí ship tận vườn!'
      },
      large: {
        headline: 'Combo vườn rộng: 1 cuộn khung 3.0 li + 1 cuộn ô 2.5 li',
        desc: 'Dùng dây 3.0 li (chịu 300kg) căng đường khung chịu lực chính, dây 2.5 li (1.500m) đan ô ngang dọc cho giàn phẳng đẹp không võng.',
        items: [{ key: '3.0li-full', qty: 1 }, { key: '2.5li-full', qty: 1 }],
        saveText: 'Tổng 2.500m dây đặc ruột cho 2–4 sào chỉ 838.000đ — Đã bao ship toàn quốc!'
      },
      farm: {
        headline: 'Trang trại chuyên canh: Từ 2 cuộn 3.0 li + 2 cuộn 2.0/2.5 li',
        desc: 'Đan ô diện tích lớn cực lợi với dây 2.0 li (2.200m/cuộn) kết hợp dây khung 3.0 li (1.000m/cuộn).',
        items: [{ key: '3.0li-full', qty: 2 }, { key: '2.0li-full', qty: 2 }],
        saveText: 'Tổng tới 6.400m dây · Liên hệ Zalo 0392.010.455 để nhận thêm ưu đãi giá sỉ đại lý!'
      }
    }
  },
  'chanh-nho': {
    title: 'Giàn chanh dây, giàn nho, gấc, su su',
    recommendations: {
      small: {
        headline: 'Khuyên dùng: 1 cuộn 3.0 li (1.000m · chịu 300kg)',
        desc: 'Giàn chanh dây, nho để lâu năm và tán quả nặng nên ưu tiên tối thiểu cỡ 3.0 li để căng chắc, không võng giữa mùa mưa.',
        items: [{ key: '3.0li-full', qty: 1 }],
        saveText: 'Nguyên cuộn 1.000m chỉ 419k bao ship (~420đ/m), rẻ hơn 2,6 lần so với mua lẻ 100m (110k).'
      },
      medium: {
        headline: 'Chuẩn giàn lâu năm: 1 cuộn khung 3.5 li + 1 cuộn ô 3.0 li',
        desc: 'Khung biên & dây chính dùng 3.5 li (chịu 350kg), dây đan ô mặt giàn dùng 3.0 li (1.000m) — giàn phủ kín trái vẫn căng đét.',
        items: [{ key: '3.5li-full', qty: 1 }, { key: '3.0li-full', qty: 1 }],
        saveText: 'Tổng 1.750m dây chịu lực cao chỉ 838.000đ bao ship — không nóng cháy ngọn non như dây thép!'
      },
      large: {
        headline: 'Vườn chanh dây 2–4 sào: 1 cuộn 5.0 li + 2 cuộn 3.0 li',
        desc: 'Khung trục chính dùng sợi 5.0 li to nhất kho chống võng nhịp cọc xa, kết hợp 2.000m dây 3.0 li đan giàn cực bền.',
        items: [{ key: '5.0li-full', qty: 1 }, { key: '3.0li-full', qty: 2 }],
        saveText: 'Bộ 3 cuộn 30kg (2.400m) chỉ 1.257.000đ đã bao gồm toàn bộ phí ship tận vườn!'
      },
      farm: {
        headline: 'Trang trại quy mô lớn: 2 cuộn 5.0 li + 3 cuộn 3.0 li',
        desc: 'Đủ dựng hàng nghìn m² giàn chanh dây / nho tiêu chuẩn cao. Kho hỗ trợ gửi xe tải hoặc bưu cục tận rẫy.',
        items: [{ key: '5.0li-full', qty: 2 }, { key: '3.0li-full', qty: 3 }],
        saveText: 'Từ 5 cuộn trở lên nhắn Zalo 0392.010.455 để kho chiết khấu thêm cho nhà vườn!'
      }
    }
  },
  'sau-rieng': {
    title: 'Giằng cành & cột trái sầu riêng mùa bão',
    recommendations: {
      small: {
        headline: 'Vườn nhỏ: 1 cuộn 3.5 li (750m · chịu 350kg)',
        desc: 'Dây 3.5 li chịu lực 350kg phù hợp kéo giằng cành mang trái lên thân chính chống gãy tét khi gió lớn.',
        items: [{ key: '3.5li-full', qty: 1 }],
        saveText: 'Cuộn 750m chỉ 419k bao ship — không gỉ ăn vỏ cây như dây kẽm, tháo ra cất dùng mùa sau.'
      },
      medium: {
        headline: 'Vườn 1 sào / 30–60 cây: 1 cuộn 5.0 li + 1 cuộn 2.5 li',
        desc: 'Dùng dây 5.0 li siêu chịu lực giằng các cành lớn mang nhiều trái, kèm dây 2.5 li (1.500m) cột cuống trái cực chắc.',
        items: [{ key: '5.0li-full', qty: 1 }, { key: '2.5li-full', qty: 1 }],
        saveText: 'Combo giằng cành + cột trái bảo vệ cả vườn sầu riêng trước bão chỉ 838.000đ bao ship!'
      },
      large: {
        headline: 'Vườn 100–200 cây: 2 cuộn 5.0 li + 1 cuộn 3.5 li',
        desc: 'Đủ dây 5.0 li cho cành cái to và 3.5 li (750m) cho cành nhánh, giúp giữ nguyên vụ thu hoạch qua mùa gió Tây Nguyên / Miền Tây.',
        items: [{ key: '5.0li-full', qty: 2 }, { key: '3.5li-full', qty: 1 }],
        saveText: 'Tổng 1.550m dây tải nặng — bao ship tận xã/thôn, mở kiểm tra sợi 5.0 li mới trả tiền!'
      },
      farm: {
        headline: 'Vườn lớn nhiều hecta: 4 cuộn 5.0 li + 2 cuộn 2.5 li',
        desc: 'Sợi 5.0 li độc quyền sẵn kho số lượng lớn. Gửi nhanh đi Đắk Lắk, Gia Lai, Đắk Nông, Lâm Đồng, Đồng Nai, Tiền Giang, Bến Tre.',
        items: [{ key: '5.0li-full', qty: 4 }, { key: '2.5li-full', qty: 2 }],
        saveText: 'Đơn từ 5 cuộn nhắn Zalo 0392.010.455 để nhận giá sỉ tốt nhất tại kho!'
      }
    }
  },
  'tieu': {
    title: 'Buộc dây tiêu, néo trụ tiêu & khung thanh long',
    recommendations: {
      small: {
        headline: 'Khuyên dùng: 1 cuộn 3.5 li (750m) để néo trụ',
        desc: 'Néo trụ tiêu nghiêng sau mùa mưa hoặc căng khung chữ T thanh long dùng dây 3.5 li (chịu 350kg) cực bền.',
        items: [{ key: '3.5li-full', qty: 1 }],
        saveText: 'Chỉ 419.000đ bao ship — không gỉ sét khi phun thuốc hay gặp mưa axit.'
      },
      medium: {
        headline: 'Combo chuẩn vườn tiêu: 1 cuộn 3.5 li + 1 cuộn 1.5 li',
        desc: 'Dây 3.5 li néo đầu trụ xuống cọc đất chống đổ, dây 1.5 li (tới 4.000m!) buộc thân dây tiêu vào trụ siêu tiết kiệm (~120đ/m).',
        items: [{ key: '3.5li-full', qty: 1 }, { key: '1.5li-full', qty: 1 }],
        saveText: '4.750 mét dây dùng thoải mái nhiều năm chỉ 899.000đ — Đã bao ship toàn quốc!'
      },
      large: {
        headline: 'Vườn tiêu / thanh long lớn: 2 cuộn 3.5 li + 1 cuộn 2.0 li',
        desc: '1.500m dây néo 3.5 li + 2.200m dây buộc 2.0 li chịu nắng gió Tây Nguyên / Bình Thuận cực tốt.',
        items: [{ key: '3.5li-full', qty: 2 }, { key: '2.0li-full', qty: 1 }],
        saveText: 'Tổng 3.700m dây chỉ 1.257.000đ bao ship tận vườn!'
      },
      farm: {
        headline: 'Trang trại chuyên canh: 3 cuộn 5.0 li + 2 cuộn 1.5 li',
        desc: 'Khung thanh long & néo trụ quy mô lớn dùng 5.0 li kết hợp 8.000m dây 1.5 li buộc cành nhánh.',
        items: [{ key: '5.0li-full', qty: 3 }, { key: '1.5li-full', qty: 2 }],
        saveText: 'Nhắn Zalo 0392.010.455 để kho báo giá sỉ theo lô 5–20 cuộn!'
      }
    }
  },
  'rao-ga': {
    title: 'Căng lưới rào gà vịt, quây vườn & đầm tôm',
    recommendations: {
      small: {
        headline: 'Hộ nuôi sân vườn: 1 cuộn 2.5 li (1.500m)',
        desc: 'Căng 3–4 đường ngang giữ lưới cước rào gà vịt thẳng tắp, gà không chui lọt dưới chân lưới, mưa nắng không gỉ.',
        items: [{ key: '2.5li-full', qty: 1 }],
        saveText: 'Nếu rào ngắn chỉ cần 100–300m, bác có thể đặt lẻ từ 99k hoặc rủ hàng xóm chia chung cuộn 419k rẻ gấp 4 lần!'
      },
      medium: {
        headline: 'Quây vườn / rào ao: 1 cuộn 3.0 li (1.000m · chịu 300kg)',
        desc: 'Dây 3.0 li căng khỏe giữa các cọc bê tông cách xa 3–4m mà vẫn thẳng, rất bền trong môi trường ẩm ao cá, đầm tôm.',
        items: [{ key: '3.0li-full', qty: 1 }],
        saveText: 'Chỉ 419.000đ bao ship (~420đ/m), nhẹ gấp 5 lần dây kẽm nên một mình tự căng rất nhanh.'
      },
      large: {
        headline: 'Rào rẫy / đầm tôm rộng: 2 cuộn 3.5 li (1.500m)',
        desc: 'Dây 3.5 li chịu lực 350kg không bị nước mặn / hơi muối ăn mòn như dây kẽm gai hay cáp thép.',
        items: [{ key: '3.5li-full', qty: 2 }],
        saveText: 'Tổng 1.500m dây chịu lực 350kg chỉ 838.000đ — Đã bao ship toàn quốc!'
      },
      farm: {
        headline: 'Trang trại chăn nuôi / đầm lớn: 4 cuộn 3.5 li (3.000m)',
        desc: 'Đủ căng 4–5 tầng dây hàng rào cho hàng trăm mét chu vi trại hoặc hệ thống đầm tôm.',
        items: [{ key: '3.5li-full', qty: 4 }],
        saveText: 'Nhắn Zalo 0392.010.455 để kho gửi video thực tế và báo giá ưu đãi cho đơn nhiều cuộn!'
      }
    }
  },
  'nha-mang': {
    title: 'Nhà màng, đỡ lưới che nắng, chống chim & dây phơi',
    recommendations: {
      small: {
        headline: 'Khuyên dùng: Nửa cuộn 1.5 li (2.000m) hoặc 1 cuộn 2.5 li',
        desc: 'Treo thân cà chua, căng lưới chống chim dùng 1.5 li siêu dài; làm dây phơi quần áo/nông sản chọn 2.5 li cực chắc sạch.',
        items: [{ key: '2.5li-full', qty: 1 }],
        saveText: 'Không bao giờ ra vết gỉ vàng lên quần áo hay lưới che như dây kẽm!'
      },
      medium: {
        headline: 'Chuẩn nhà lưới / chống chim: 1 cuộn to 1.5 li (4.000m)',
        desc: 'Tới 4.000 mét trong một cuộn to, tính ra chỉ ~120đ/mét — cực kỳ tiết kiệm để đan đỡ lưới che nắng và căng lưới chống chim.',
        items: [{ key: '1.5li-full', qty: 1 }],
        saveText: '4.000m chỉ 480.000đ bao ship (~120đ/m) — rẻ nhất trong tất cả các cỡ dây tại kho!'
      },
      large: {
        headline: 'Nhà màng dưa lưới / cà chua: 1 cuộn 2.0 li + 1 cuộn 3.0 li',
        desc: 'Dây 3.0 li chạy trục ngang chịu tải toàn bộ hàng cây, dây 2.0 li (2.200m) đỡ lưới che nắng & ép màng rất bền.',
        items: [{ key: '3.0li-full', qty: 1 }, { key: '2.0li-full', qty: 1 }],
        saveText: 'Tổng 3.200m chỉ 838.000đ bao ship — tái sử dụng qua nhiều lứa dưa lưới!'
      },
      farm: {
        headline: 'Khu nhà màng quy mô lớn: 2 cuộn 3.0 li + 2 cuộn 1.5 li',
        desc: 'Cung cấp đủ 10.000m dây cho toàn bộ hệ thống nhà màng, đỡ lưới lan, ép màng mái.',
        items: [{ key: '3.0li-full', qty: 2 }, { key: '1.5li-full', qty: 2 }],
        saveText: 'Kho có đủ hóa đơn giao nhận, chiết khấu tốt cho trang trại lấy số lượng lớn!'
      }
    }
  }
};

let calcJob = 'bau-muop';
let calcScale = 'medium';

function renderCalculator() {
  const container = document.getElementById('calcResult');
  if (!container) return;

  const rec = CALC_MATRIX[calcJob].recommendations[calcScale];
  const total = rec.items.reduce((sum, item) => sum + VARIANT_MAP[item.key].price * item.qty, 0);

  container.innerHTML = `
    <span class="calc-result__badge">Gợi ý tối ưu cho vườn của bác</span>
    <h3>${rec.headline}</h3>
    <p class="calc-result__desc">${rec.desc}</p>

    <div class="calc-result__lines">
      ${rec.items
        .map((it) => {
          const v = VARIANT_MAP[it.key];
          return `
            <div class="calc-result__line">
              <span>${it.qty} × ${v.label}</span>
              <strong>${formatVND(v.price * it.qty)}</strong>
            </div>
          `;
        })
        .join('')}
    </div>

    <div class="calc-result__total">
      <span>Tổng cộng (Đã bao ship)</span>
      <strong>${formatVND(total)}</strong>
    </div>

    <p class="calc-result__save">💡 ${rec.saveText}</p>

    <button type="button" class="btn btn--amber btn--lg btn--full" id="btnApplyCalc">
      Áp dụng gợi ý này vào đơn đặt hàng
    </button>
  `;

  const applyBtn = document.getElementById('btnApplyCalc');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      cartItems = rec.items.map((it) => ({ key: it.key, qty: it.qty }));
      renderCart();
      document.getElementById('dat-hang').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   3. MULTI-LINE ORDER CART & FORM CHECKOUT
   ========================================================================== */
let cartItems = [{ key: '2.5li-full', qty: 1 }];

function renderCart() {
  const list = document.getElementById('cartList');
  const subtotalEl = document.getElementById('orderSubtotal');
  const shippingTextEl = document.getElementById('orderShippingText');
  const grandTotalEl = document.getElementById('orderGrandTotal');
  const shippingBadge = document.getElementById('shippingBadge');
  const msbPriceHint = document.getElementById('msbPriceHint');

  if (!list) return;

  const optionsHtml = (selectedKey) =>
    PRODUCTS.map(
      (p) => `
        <optgroup label="Dây PET đặc ruột ${p.size} (${p.lengthM.toLocaleString('vi-VN')}m/cuộn · ${p.load})">
          ${p.variants
            .map(
              (v) =>
                `<option value="${v.key}" ${v.key === selectedKey ? 'selected' : ''}>${v.label} — ${formatVND(v.price)}</option>`
            )
            .join('')}
        </optgroup>
      `
    ).join('');

  list.innerHTML = cartItems
    .map((item, idx) => {
      const v = VARIANT_MAP[item.key] || ALL_VARIANTS[0];
      return `
        <div class="cart-line" data-idx="${idx}">
          <div class="cart-line__top">
            <select class="cart-line__select" aria-label="Chọn loại dây và quy cách" data-cart-select="${idx}">
              ${optionsHtml(item.key)}
            </select>
            ${
              cartItems.length > 1
                ? `<button type="button" class="cart-line__remove" data-cart-remove="${idx}" aria-label="Xoá dòng này">&times;</button>`
                : ''
            }
          </div>
          <div class="cart-line__bottom">
            <div class="qty-stepper">
              <button type="button" data-cart-dec="${idx}" aria-label="Giảm số lượng">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-inc="${idx}" aria-label="Tăng số lượng">+</button>
            </div>
            <span class="cart-line__price">${formatVND(v.price * item.qty)}</span>
          </div>
        </div>
      `;
    })
    .join('');

  let subtotal = 0;
  let allFreeShip = true;
  let anyFreeShip = false;

  cartItems.forEach((item) => {
    const v = VARIANT_MAP[item.key] || ALL_VARIANTS[0];
    subtotal += v.price * item.qty;
    if (v.freeShip) anyFreeShip = true;
    else allFreeShip = false;
  });

  subtotalEl.textContent = formatVND(subtotal);
  grandTotalEl.textContent = formatVND(subtotal);

  if (allFreeShip) {
    shippingTextEl.textContent = 'Miễn phí (Bao ship toàn quốc)';
    shippingTextEl.className = 'text-green';
    shippingBadge.textContent = 'MIỄN PHÍ SHIP TOÀN QUỐC';
    shippingBadge.className = 'order-summary-card__tag';
    if (msbPriceHint) msbPriceHint.textContent = `${formatVND(subtotal)} · Bao ship`;
  } else if (anyFreeShip) {
    shippingTextEl.textContent = 'Gộp chung đơn cuộn (Hỗ trợ ship)';
    shippingTextEl.className = 'text-green';
    shippingBadge.textContent = 'ƯU ĐÃI SHIP GỘP ĐƠN CUỘN';
    shippingBadge.className = 'order-summary-card__tag';
    if (msbPriceHint) msbPriceHint.textContent = `Tổng ${formatVND(subtotal)}`;
  } else {
    shippingTextEl.textContent = 'Kho báo cước thấp nhất khi gọi xác nhận';
    shippingTextEl.className = '';
    shippingBadge.textContent = 'HÀNG CẮT LẺ THEO MÉT';
    shippingBadge.className = 'order-summary-card__tag order-summary-card__tag--note';
    if (msbPriceHint) msbPriceHint.textContent = `Tạm tính ${formatVND(subtotal)}`;
  }
}

function selectVariantAndScroll(variantKey) {
  if (!VARIANT_MAP[variantKey]) return;
  cartItems = [{ key: variantKey, qty: 1 }];
  renderCart();
  const orderEl = document.getElementById('dat-hang');
  if (orderEl) {
    orderEl.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   4. LIGHTBOX VIEWER (Touch swipe + Keyboard arrows)
   ========================================================================== */
let lbItems = [];
let lbIndex = 0;

function bindLightboxTriggers() {
  const nodes = Array.from(document.querySelectorAll('.lightbox-trigger'));
  lbItems = nodes.map((el) => ({
    src: el.dataset.src,
    caption: el.dataset.caption || el.querySelector('img')?.alt || ''
  }));

  nodes.forEach((el, idx) => {
    if (el.dataset.lbBound) return;
    el.dataset.lbBound = '1';
    el.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const currentNodes = Array.from(document.querySelectorAll('.lightbox-trigger'));
      lbItems = currentNodes.map((n) => ({
        src: n.dataset.src,
        caption: n.dataset.caption || n.querySelector('img')?.alt || ''
      }));
      lbIndex = currentNodes.indexOf(el);
      if (lbIndex < 0) lbIndex = idx;
      openLightbox(lbIndex);
    });
  });
}

function openLightbox(index) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const cap = document.getElementById('lbCaption');
  if (!lb || !lbItems.length) return;

  lbIndex = (index + lbItems.length) % lbItems.length;
  img.src = lbItems[lbIndex].src;
  img.alt = lbItems[lbIndex].caption;
  cap.textContent = `${lbItems[lbIndex].caption} (${lbIndex + 1}/${lbItems.length})`;
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.hidden = true;
  document.body.style.overflow = '';
}

/* ==========================================================================
   5. ORDER SUBMISSION & ZALO CHECKOUT MODAL
   ========================================================================== */
let lastOrderText = '';

function isValidVNPhone(raw) {
  const cleaned = raw.replace(/[\s.\-()]/g, '');
  return /^(0|\+84)[35789]\d{8}$/.test(cleaned);
}

function openOrderModal(code, summaryText, savedToSheet) {
  lastOrderText = summaryText;
  document.getElementById('modalOrderCode').textContent = code;
  const subEl = document.querySelector('#orderModal .modal-sub');
  if (subEl) {
    if (savedToSheet) {
      subEl.innerHTML = `Mã đơn: <strong id="modalOrderCode">${code}</strong> · <span class="modal-saved-badge">✓ Đã lưu đơn tự động về kho</span> — Kho sẽ gọi xác nhận sớm nhất!`;
    } else {
      subEl.innerHTML = `Mã đơn: <strong id="modalOrderCode">${code}</strong> · Bấm nút bên dưới để sao chép và gửi nhanh qua Zalo kho.`;
    }
  }
  document.getElementById('modalSummaryText').textContent = summaryText;
  document.getElementById('modalToast').textContent = '';
  document.getElementById('orderModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  document.getElementById('orderModal').hidden = true;
  document.body.style.overflow = '';
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
}

/* ==========================================================================
   6. BOOTSTRAP ALL LISTENERS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Initial renders
  renderProductCards();
  renderCalculator();
  renderCart();
  bindLightboxTriggers();

  // Pricing toggle (Full coil vs Retail)
  document.querySelectorAll('.pricing-toggle__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pricing-toggle__btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      currentPricingMode = btn.dataset.mode;
      renderProductCards();
    });
  });

  // Delegate product card select buttons
  document.getElementById('productGrid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-select-variant]');
    if (!btn) return;
    selectVariantAndScroll(btn.dataset.selectVariant);
  });

  // Calculator listeners
  document.getElementById('calcJobOptions')?.addEventListener('click', (e) => {
    const chip = e.target.closest('.calc-chip');
    if (!chip) return;
    document.querySelectorAll('#calcJobOptions .calc-chip').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    calcJob = chip.dataset.job;
    renderCalculator();
  });

  document.getElementById('calcScaleOptions')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.scale-pill');
    if (!pill) return;
    document.querySelectorAll('#calcScaleOptions .scale-pill').forEach((p) => p.classList.remove('is-active'));
    pill.classList.add('is-active');
    calcScale = pill.dataset.scale;
    renderCalculator();
  });

  // Applications filter bar
  document.getElementById('appFilterBar')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    document.querySelectorAll('#appFilterBar .filter-pill').forEach((p) => p.classList.remove('is-active'));
    pill.classList.add('is-active');
    const filter = pill.dataset.filter;
    document.querySelectorAll('#appGrid .app-card').forEach((card) => {
      const match = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });

  // Cart interactions
  document.getElementById('cartList')?.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-cart-select]');
    if (!sel) return;
    const idx = Number(sel.dataset.cartSelect);
    cartItems[idx].key = sel.value;
    renderCart();
  });

  document.getElementById('cartList')?.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-cart-inc]');
    const dec = e.target.closest('[data-cart-dec]');
    const rem = e.target.closest('[data-cart-remove]');

    if (inc) {
      const idx = Number(inc.dataset.cartInc);
      cartItems[idx].qty = Math.min(99, cartItems[idx].qty + 1);
      renderCart();
    } else if (dec) {
      const idx = Number(dec.dataset.cartDec);
      cartItems[idx].qty = Math.max(1, cartItems[idx].qty - 1);
      renderCart();
    } else if (rem) {
      const idx = Number(rem.dataset.cartRemove);
      if (cartItems.length > 1) {
        cartItems.splice(idx, 1);
        renderCart();
      }
    }
  });

  document.getElementById('btnAddLine')?.addEventListener('click', () => {
    const existingKeys = new Set(cartItems.map((i) => i.key));
    const fallback = ['3.0li-full', '3.5li-full', '2.5li-full', '5.0li-full', '2.0li-full', '1.5li-full'].find(
      (k) => !existingKeys.has(k)
    ) || '3.0li-full';
    cartItems.push({ key: fallback, qty: 1 });
    renderCart();
  });

  // Order Form submission
  document.getElementById('orderForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('formError');
    const name = document.getElementById('cusName').value.trim();
    const phone = document.getElementById('cusPhone').value.trim();
    const address = document.getElementById('cusAddress').value.trim();
    const note = document.getElementById('cusNote').value.trim();

    if (!name) {
      errEl.textContent = 'Vui lòng nhập họ tên của bác/anh chị.';
      errEl.hidden = false;
      document.getElementById('cusName').focus();
      return;
    }
    if (!isValidVNPhone(phone)) {
      errEl.textContent = 'Số điện thoại chưa đúng (cần đủ 10 số, VD: 0392010455).';
      errEl.hidden = false;
      document.getElementById('cusPhone').focus();
      return;
    }
    if (!address || address.length < 6) {
      errEl.textContent = 'Vui lòng nhập rõ địa chỉ (Thôn/Ấp, Xã, Huyện, Tỉnh) để shipper giao tận nhà.';
      errEl.hidden = false;
      document.getElementById('cusAddress').focus();
      return;
    }

    errEl.hidden = true;

    const code = 'PET-' + String(Math.floor(1000 + Math.random() * 9000));
    const itemDetails = cartItems.map((item) => {
      const v = VARIANT_MAP[item.key];
      return {
        key: item.key,
        label: v.label,
        qty: item.qty,
        unitPrice: v.price,
        lineTotal: v.price * item.qty
      };
    });
    const lines = itemDetails.map(
      (it) => `• ${it.qty} × ${it.label}: ${formatVND(it.lineTotal)}`
    );
    const subtotal = itemDetails.reduce((s, it) => s + it.lineTotal, 0);
    const allFree = cartItems.every((i) => VARIANT_MAP[i.key].freeShip);
    const shippingText = allFree ? 'Bao ship toàn quốc' : 'Kho báo cước hàng lẻ';

    const summaryText = [
      `ĐƠN ĐẶT DÂY NHỰA PET ĐẶC RUỘT (${code})`,
      `Khách hàng: ${name}`,
      `SĐT/Zalo: ${phone}`,
      `Địa chỉ: ${address}`,
      `Sản phẩm:`,
      ...lines,
      `Tổng tạm tính: ${formatVND(subtotal)} (${shippingText})`,
      note ? `Ghi chú: ${note}` : null
    ]
      .filter(Boolean)
      .join('\n');

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
      submitBtn.innerHTML = '<span>ĐANG GỬI ĐƠN HÀNG VỀ KHO...</span>';
    }

    let savedToSheet = false;
    try {
      const resp = await fetch(SHOP_CONFIG.orderApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          name,
          phone,
          address,
          note,
          items: itemDetails,
          subtotal,
          shippingText,
          sourceUrl: window.location.href
        })
      });
      if (resp.ok) {
        const result = await resp.json().catch(() => ({}));
        savedToSheet = Boolean(result.savedToSheet);
      }
    } catch {
      // Fallback gracefully to Zalo modal if offline or local static preview
      savedToSheet = false;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('is-loading');
        submitBtn.innerHTML = originalBtnHtml;
      }
    }

    if (savedToSheet) {
      e.target.reset();
    }

    openOrderModal(code, summaryText, savedToSheet);
  });

  // Modal controls
  document.getElementById('modalClose')?.addEventListener('click', closeOrderModal);
  document.getElementById('orderModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'orderModal') closeOrderModal();
  });

  document.getElementById('btnCopyOnly')?.addEventListener('click', async () => {
    await copyText(lastOrderText);
    document.getElementById('modalToast').textContent = '✓ Đã sao chép nội dung đơn hàng!';
  });

  document.getElementById('btnCopyZalo')?.addEventListener('click', async () => {
    await copyText(lastOrderText);
    document.getElementById('modalToast').textContent = '✓ Đã sao chép đơn! Đang mở Zalo 0392.010.455 — bác dán vào gửi nhé.';
    window.open(SHOP_CONFIG.zaloUrl, '_blank', 'noopener');
  });

  // Lightbox controls + keyboard & touch swipe
  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', () => openLightbox(lbIndex - 1));
  document.getElementById('lbNext')?.addEventListener('click', () => openLightbox(lbIndex + 1));
  document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
    } else if (!document.getElementById('orderModal').hidden && e.key === 'Escape') {
      closeOrderModal();
    }
  });

  let touchStartX = 0;
  const lbEl = document.getElementById('lightbox');
  lbEl?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lbEl?.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) {
      openLightbox(lbIndex + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  // Hide desktop floating contact buttons when order section is visible (already has Call + Zalo buttons)
  const desktopFloat = document.getElementById('desktopFloat');
  const orderSection = document.getElementById('dat-hang');
  if (desktopFloat && orderSection && 'IntersectionObserver' in window) {
    const floatObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          desktopFloat.classList.toggle('is-hidden', entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    floatObs.observe(orderSection);
  }
});
