// HÀM UPDATE: Được gọi khi bạn DI CHUỘT VÀO (hover) một hình ảnh
function upDate(previewPic) {
    /* * Bước 3a: Sử dụng console.log() để kiểm tra xem sự kiện có kích hoạt không.
     */
    console.log("Sự kiện upDate đã được kích hoạt!");

    /* * Bước 3b: Sử dụng console.log để in ra thông tin alt và source của ảnh.
     */
    console.log("Thuộc tính alt: " + previewPic.alt);
    console.log("Thuộc tính source: " + previewPic.src);

    /* * Bước 3c & 3d: Thay đổi văn bản của phần tử có id="image".
     */
    document.getElementById('image').innerHTML = previewPic.alt;

    /* * Bước 3e & 3f: Thay đổi hình nền của phần tử có id="image".
     * Lưu ý: Thuộc tính backgroundImage yêu cầu cú pháp url('đường_dẫn')
     */
    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
}

// HÀM UNDO: Được gọi khi bạn DI CHUỘT RA KHỎI (mouseleave) hình ảnh
function unDo() {
    /* * Bước 4a: Cập nhật hình nền của div id="image" trở lại giá trị ban đầu.
     */
    document.getElementById('image').style.backgroundImage = "url('')";

    /* * Bước 4b: Cập nhật văn bản của div id="image" trở lại văn bản gốc.
     */
    document.getElementById('image').innerHTML = "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
}