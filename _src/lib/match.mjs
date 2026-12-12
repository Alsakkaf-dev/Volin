// Which VOLIN oil meets what the vehicle manual asks for?
// Rule 1: the viscosity grade must be exactly the one in the manual.
// Rule 2: the API category on the bottle must be the same as the one requested, or newer in the same family.
// Order of categories: api.org, "Oil Categories". FA-4 is not interchangeable with the C categories, so nothing here covers it.
export const LEVELS = {
  petrol: ['SJ', 'SL', 'SM', 'SN', 'SN PLUS', 'SP'],
  diesel: ['CF-4', 'CG-4', 'CH-4', 'CI-4', 'CJ-4', 'CK-4', 'FA-4'],
};
export const GRADES = {
  petrol: ['0W-16', '0W-20', '5W-20', '5W-30', '5W-40', '10W-30', '10W-40', '15W-40', '20W-50'],
  diesel: ['5W-30', '5W-40', '10W-30', '10W-40', '15W-40', '20W-50'],
};
export function covers(fuel, onBottle, requested) {
  if (requested === 'FA-4') return onBottle === 'FA-4';
  const order = LEVELS[fuel], a = order.indexOf(onBottle), b = order.indexOf(requested);
  return a >= 0 && b >= 0 && a >= b;
}
export function match(products, { fuel, grade, api }) {
  if (!LEVELS[fuel]) return { status: 'incomplete' };
  if (!grade) return { status: 'need-grade' };
  const product = products.find((p) => p.fuel === fuel && p.grade === grade);
  if (!product) return { status: 'no-grade' };
  if (!api) return { status: 'check-api', product };
  return { status: covers(fuel, product.api, api) ? 'match' : 'api-newer', product };
}
// Smallest number of packs that gives at least `litres` for each of `vehicles`.
export function packsNeeded(litres, vehicles, size) {
  const total = Math.round(litres * vehicles * 100) / 100;
  const packs = Math.ceil(total / size - 1e-9);
  return { total, packs, left: Math.round((packs * size - total) * 100) / 100 };
}
