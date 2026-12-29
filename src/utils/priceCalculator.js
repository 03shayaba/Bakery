export const WEIGHT_MULTIPLIERS = {
  '250g': 0.55,
  '500g': 1,
  '1kg': 1.85,
  '1.5kg': 2.65,
  '2kg': 3.45,
}

export const FLAVOUR_SURCHARGE = {
  'Classic Chocolate': 0,
  'Belgian Dark Chocolate': 120,
  'Vanilla Bean': 0,
  'Strawberry Cream': 50,
  'Black Forest': 40,
  Butterscotch: 30,
  'Red Velvet': 90,
  'Lotus Biscoff': 180,
  'Chocolate Truffle': 100,
  'Salted Caramel': 80,
  'Coffee Mocha': 60,
  'Rose Pistachio': 140,
}

/**
 * Calculates an indicative unit price in INR based on selected weight and flavour.
 * Always keeps prices rounded cleanly to the nearest ₹10.
 */
export function calculateProductPrice(product, selectedWeight, selectedFlavour) {
  if (!product) return 0
  const basePrice = product.price || 0
  const weightMultiplier =
    selectedWeight && WEIGHT_MULTIPLIERS[selectedWeight]
      ? WEIGHT_MULTIPLIERS[selectedWeight]
      : 1
  const surcharge =
    selectedFlavour && FLAVOUR_SURCHARGE[selectedFlavour]
      ? FLAVOUR_SURCHARGE[selectedFlavour]
      : 0

  const raw = basePrice * weightMultiplier + surcharge
  return Math.round(raw / 10) * 10
}
