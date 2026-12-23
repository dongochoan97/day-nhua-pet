/**
 * GOOGLE APPS SCRIPT — TỰ ĐỘNG GHI ĐƠN HÀNG DÂY NHỰA PET VÀO GOOGLE SHEETS
 *
 * HƯỚNG DẪN GẮN (1 PHÚT):
 * 1. Mở Google Sheet bạn muốn lưu đơn -> chọn menu: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Xoá hết code mẫu, dán toàn bộ file này vào và bấm Lưu (Ctrl/Cmd + S).
 * 3. Bấm nút "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment).
 * 4. Chọn loại: "Ứng dụng web" (Web app)
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Bấm "Triển khai" (Deploy) -> Cấp quyền -> Copy link Web App (dạng https://script.google.com/macros/s/.../exec)
 * 6. Gửi link đó lại cho trợ lý để gắn vào biến môi trường GOOGLE_SHEET_WEBHOOK_URL trên Vercel.
 */

const SHEET_NAME = 'DonHang';
const HEADERS = [
  'Thời gian',
  'Mã đơn',
  'Họ tên',
  'Số điện thoại',
  'Địa chỉ',
  'Chi tiết sản phẩm',
  'Tổng SL',
  'Tổng tiền (đ)',
  'Vận chuyển',
  'Ghi chú',
  'Trạng thái',
  'Nguồn trang'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#173B2D');
      headerRange.setFontColor('#FFFFFF');
      sheet.setFrozenRows(1);
    }

    const data = JSON.parse(e.postData.contents || '{}');
    const nowVN = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');

    // Thêm dấu ' trước SĐT để Google Sheets không làm mất số 0 đầu
    const phoneText = data.phone ? "'" + String(data.phone) : '';

    sheet.appendRow([
      nowVN,
      data.code || '',
      data.name || '',
      phoneText,
      data.address || '',
      data.itemsText || '',
      Number(data.totalQty) || 1,
      Number(data.subtotal) || 0,
      data.shippingText || '',
      data.note || '',
      'Đơn mới',
      data.sourceUrl || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, row: sheet.getLastRow() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: 'Day PET Google Sheet Webhook Ready' }))
    .setMimeType(ContentService.MimeType.JSON);
}
