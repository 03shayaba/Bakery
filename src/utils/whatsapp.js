import { businessConfig } from '../config/businessConfig'

export function formatINR(amount) {
  const num = Number(amount || 0)
  return `${businessConfig.currencySymbol}${num.toLocaleString('en-IN')}`
}

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message)
  const cleanNumber = (businessConfig.whatsappNumber || '').replace(/\D/g, '')
  if (cleanNumber) {
    return `https://wa.me/${cleanNumber}?text=${encoded}`
  }
  return `https://wa.me/?text=${encoded}`
}

export function hasConfiguredWhatsAppNumber() {
  return Boolean((businessConfig.whatsappNumber || '').replace(/\D/g, ''))
}

export function buildProductEnquiryMessage({
  name,
  weight,
  flavour,
  quantity = 1,
  cakeMessage,
  preferredDate,
  specialInstructions,
  estimatedTotal,
}) {
  const lines = [
    `Hello ${businessConfig.brandName},`,
    '',
    'I would like to enquire about the following order:',
    '',
    `Product: ${name}`,
    weight ? `Weight: ${weight}` : null,
    flavour ? `Flavour: ${flavour}` : null,
    `Quantity: ${quantity}`,
    cakeMessage ? `Cake Message: ${cakeMessage}` : null,
    preferredDate ? `Preferred Date: ${preferredDate}` : null,
    specialInstructions ? `Special Instructions: ${specialInstructions}` : null,
    estimatedTotal ? `Estimated Total: ${formatINR(estimatedTotal)} (indicative)` : null,
    '',
    'Please confirm availability and final pricing.',
  ].filter((line) => line !== null)

  return lines.join('\n')
}

export function buildCartEnquiryMessage({ items, customer, estimatedTotal }) {
  const itemLines = items.map((item, idx) => {
    const details = [
      `${idx + 1}. ${item.name}`,
      item.weight ? `   Weight: ${item.weight}` : null,
      item.flavour ? `   Flavour: ${item.flavour}` : null,
      `   Qty: ${item.qty} × ${formatINR(item.unitPrice)} = ${formatINR(item.unitPrice * item.qty)}`,
      item.cakeMessage ? `   Cake Message: "${item.cakeMessage}"` : null,
    ]
      .filter(Boolean)
      .join('\n')
    return details
  })

  const lines = [
    `Hello ${businessConfig.brandName},`,
    '',
    'I would like to enquire about the following order:',
    '',
    ...itemLines,
    '',
    `Estimated Subtotal: ${formatINR(estimatedTotal)} (indicative, excluding any delivery charges)`,
    '',
    customer?.fullName ? `Name: ${customer.fullName}` : null,
    customer?.phone ? `Mobile: ${customer.phone}` : null,
    customer?.fulfillment ? `Preference: ${customer.fulfillment}` : null,
    customer?.address ? `Address: ${customer.address}` : null,
    customer?.preferredDate ? `Preferred Date: ${customer.preferredDate}` : null,
    customer?.preferredTime ? `Preferred Time: ${customer.preferredTime}` : null,
    customer?.notes ? `Instructions: ${customer.notes}` : null,
    '',
    'Please confirm availability and final pricing.',
  ].filter((line) => line !== null)

  return lines.join('\n')
}

export function buildCustomCakeMessage(data) {
  const lines = [
    `Hello ${businessConfig.brandName},`,
    '',
    'I would like to request a quote for a custom cake:',
    '',
    `Occasion: ${data.occasion || '-'}`,
    `Shape: ${data.shape || '-'}`,
    `Flavour: ${data.flavour === 'Custom Flavour' ? data.customFlavour || 'Custom' : data.flavour || '-'}`,
    `Size: ${data.size === 'Custom Weight' ? data.customWeight || 'Custom' : data.size || '-'}`,
    `Colour Theme: ${data.colorName || '-'}${data.customColor ? ` (${data.customColor})` : ''}`,
    data.cakeMessage ? `Message on Cake: "${data.cakeMessage}"` : null,
    data.designDescription ? `Design Notes: ${data.designDescription}` : null,
    data.hasReferenceImage
      ? 'Reference Image: Selected locally (I will attach it manually in this WhatsApp chat).'
      : null,
    data.specialInstructions ? `Special Instructions: ${data.specialInstructions}` : null,
    '',
    data.customerName ? `Name: ${data.customerName}` : null,
    data.phone ? `Mobile: ${data.phone}` : null,
    data.preferredDate ? `Preferred Date: ${data.preferredDate}` : null,
    data.preferredTime ? `Preferred Time: ${data.preferredTime}` : null,
    data.fulfillment ? `Fulfillment: ${data.fulfillment}` : null,
    data.location ? `Location: ${data.location}` : null,
    '',
    'Please share availability and final quote. Thank you!',
  ].filter((line) => line !== null)

  return lines.join('\n')
}

export function buildGalleryEnquiryMessage(item) {
  return [
    `Hello ${businessConfig.brandName},`,
    '',
    `I loved the design "${item.title}" (${item.category}) from your website gallery.`,
    'Could you share availability and indicative pricing for a similar custom bake?',
  ].join('\n')
}
