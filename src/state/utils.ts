import type { CartItemType, CartNoticesType, ShopProduct } from './types';

export const reconcileCart = (items: CartItemType, products: ShopProduct[]) => {
  const productsById = new Map(products.map((product) => [product.id, product]));

  const updatedItems: CartItemType = {};
  const cartNotices: CartNoticesType = {};

  for (const [id, item] of Object.entries(items)) {
    const current = productsById.get(item.product.id);
    if (!current) {
      updatedItems[Number(id)] = item;
      cartNotices[Number(id)] = {
        unavailable: true,
        quantityChanged: false,
        titleChanged: false,
        descriptionChanged: false,
        priceChanged: false,
      };
      continue;
    }

    updatedItems[Number(id)] = {
      product: current,
      quantity: Math.min(item.quantity, current.stock),
    };
    const notice = {
      unavailable: false,
      quantityChanged: item.quantity > current.stock,
      titleChanged: item.product.title !== current.title,
      descriptionChanged: item.product.description !== current.description,
      priceChanged: item.product.price !== current.price,
    };
    if (Object.values(notice).some(Boolean)) cartNotices[Number(id)] = notice;
  }
  return { items: updatedItems, cartNotices };
};
