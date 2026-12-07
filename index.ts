type DeliveryMethod = "pickup" | "courier";

interface Order {
  title: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  isUrgent: boolean;
}

function validateOrder(order: Order): string | null {
  if (order.title.trim() === "") {
    return "название не должно быть пустым";
  }
  if (order.price < 0 || !Number.isFinite(order.price)) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgencyCost = order.isUrgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyCost;

  return { subtotal, deliveryCost, urgencyCost, total };
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.title}»: ${error}`);
    return;
  }
  const result = calculateOrder(order);
  console.log(
    `${order.title} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgencyCost} | итого: ${result.total}`
  );
}

const order1: Order = { title: "Набор стикеров", price: 250, quantity: 4, delivery: "pickup", isUrgent: false };
const order2: Order = { title: "Футболка", price: 1200, quantity: 2, delivery: "courier", isUrgent: true };
const order3: Order = { title: "Значок", price: 150, quantity: 0, delivery: "pickup", isUrgent: false };
const order4: Order = { title: "Плакат", price: -100, quantity: 1, delivery: "courier", isUrgent: false };

printOrder(order1);
printOrder(order2);
printOrder(order3);
printOrder(order4);