// delivery.js - calculates delivery fee and final order total
// Rules: Free delivery for members or orders of 50 GEL and more; otherwise 3 GEL + 0.5 GEL per km.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseDeliveryFee = 3 + distanceKm * 0.5;
let deliveryFee;

// decision
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = baseDeliveryFee;
}

const finalTotal = orderTotal + deliveryFee;

// result
if (deliveryFee === 0) {
  console.log(`Your order is ${orderTotal} GEL with free delivery. Total to pay: ${finalTotal} GEL.`);
} else {
  console.log(`Your order is ${orderTotal} GEL and delivery for ${distanceKm} km costs ${deliveryFee} GEL. Total to pay: ${finalTotal} GEL.`);
}
