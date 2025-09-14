// Bước 1: Định nghĩa kiểu cho callback
// Bước 2: Xây dựng hàm checkCondition
// Bước 3: Xây dựng hàm Callback function
// Bước 4: Gọi hàm checkCondition
type callbackType = (condition: boolean) => void;

const checkCondition = (condition: boolean, callback: callbackType): void => {
  setTimeout(() => {
    callback(condition);
  }, 1000); 
};

const display = (condition: boolean): void => {
  console.log(`Điều kiện trả về: ${condition}`);
};

checkCondition(true, display);
checkCondition(false, display);
