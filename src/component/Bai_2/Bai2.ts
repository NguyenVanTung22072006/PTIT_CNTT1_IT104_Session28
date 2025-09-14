// Bước 1: Định nghĩa kiểu cho callback
// Bước 2: Xây dựng hàm delayedCallback
// Bước 3: Xây dựng callback function
// Bước 4: Gọi hàm delayedCallback


type Callback = () => void;

function delayedCallback(callback: Callback, delay: number): void {
  setTimeout(() => {
    callback();
  }, delay);
}

delayedCallback(() => {
  console.log("Xin chào sau 3 giây");
}, 3000);
