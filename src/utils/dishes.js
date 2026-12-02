// Packaging and bread slices sometimes get added to an order as line items
// for billing purposes. They aren't dishes, so dish statistics (favourite
// dish, distinct dishes, food twin, ratings list) must ignore them.
export const NON_DISH_NAMES = new Set(['кутия', 'хляб филия', 'филия хляб']);

export const isNonDish = (name) => NON_DISH_NAMES.has((name || '').trim().toLowerCase());
