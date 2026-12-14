export function estimate(hours, rate) {
  if (![hours, rate].every(x => Number.isFinite(x) && x >= 0))
    throw new RangeError('Введите неотрицательные числа')
  return Math.round(hours * rate * 100) / 100
}
