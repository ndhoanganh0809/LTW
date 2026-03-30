
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio của Nguyễn Đỗ Hoàng Anh đã load xong!');

    // 1. Tạo một thẻ div chứa nội dung thông báo
    const toastMessage = document.createElement('div');
    toastMessage.textContent = 'Chào mừng bạn đến với portfolio của mình! 🎉';
    
    // 2. Thêm class để gắn CSS
    toastMessage.className = 'welcome-toast';

    // 3. Chèn thẻ div này vào cuối thẻ body
    document.body.appendChild(toastMessage);

    // 4. Thiết lập thời gian tự động ẩn thông báo sau 3 giây (3000ms)
    setTimeout(() => {
        toastMessage.classList.add('hide'); // Thêm class 'hide' để kích hoạt hiệu ứng mờ dần
        
        // Xóa hẳn phần tử khỏi HTML sau khi hiệu ứng mờ kết thúc (0.5s) để dọn dẹp bộ nhớ
        setTimeout(() => toastMessage.remove(), 500); 
    }, 3000);
});
