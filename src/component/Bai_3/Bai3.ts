// Bước 1: Định nghĩa kiểu cho callback
// Bước 2: Xây dựng hàm processArray
// Bước 3: Xây dựng hàm Callback function
// Bước 4: Gọi hàm processArray
type callbackType = (item: number) => void;

const processArray = (arr: number[], callback: callbackType): void => {
  arr.forEach((item, index) => {
    setTimeout(() => {
      callback(item);
    }, (index + 1) * 1000);
  });
};

const handleLogItem = (item: number): void => {
  console.log(`Phần tử thứ: ${item}`);
};

const numbers: number[] = [1, 2, 3, 4, 5];
processArray(numbers, handleLogItem);
