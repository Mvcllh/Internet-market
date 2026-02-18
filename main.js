

function calculateTotal(price, discountPercent) {

  const discountAmount = price * (discountPercent / 100);

  const finalPrice = price - discountAmount;

  return finalPrice;
}


const result1 = calculateTotal(1200, 20); 
const result2 = calculateTotal(5000, 10);  
const result3 = calculateTotal(2500, 50); 


console.log("Результат 1 (1000, 20%):", result1);
console.log("Результат 2 (500, 10%):", result2);
console.log("Результат 3 (2500, 50%):", result3);
