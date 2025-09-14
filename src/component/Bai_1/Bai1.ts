// Bước 1: Định nghĩa kiểu cho callback
// Bước 2: Xây dựng hàm calculate 
// Bước 3: Xây dựng hàm Callback function
// Bước 4: gọi hàm calculate

type callbackType  = (resuLt: number) => void;

const calculate = (a: number, b: number, callBack: callbackType) => {
  const sum = a + b;
  callBack(sum);
}

const handleLogSum = (resuLt: number): void => {
  console.log(resuLt);
}

calculate(1, 3, handleLogSum);
calculate(4, 2, handleLogSum)