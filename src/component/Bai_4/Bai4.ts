// Bước 1: Định nghĩa kiểu callback
// Bước 2: Xây dựng hàm displayNumbers
// Bước 3: Xây dựng hàm Callback function
// Bước 4: Gọi hàm displayNumbers

type callbackType = (num: number) => void;

const displayNumbers = (callback: callbackType, delay: number): void => {
  let count = 1;
  setInterval(() => {
    callback(count);
    count++;
  }, delay);
};

const handleLogNumber = (num: number): void => {
  console.log(`Số thứ tự: ${num}`);
};

displayNumbers(handleLogNumber, 1000);
