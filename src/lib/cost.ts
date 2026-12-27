export interface Priced {
  monthlyPrice: number;
  promo: { monthlyPrice: number; months: number } | null;
  setupFee: number;
  modem: { oneOff: number; monthly: number } | null;
}

export interface CostLine {
  label: string;
  amount: number;
}

const cents = (n: number) => Math.round(n * 100);

export const money = (n: number) =>
  '$' +
  n.toLocaleString('en-NZ', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });

/** Every charge over the period. The total is always the sum of these lines. */
export function breakdown(plan: Priced, months: number, withModem: boolean): CostLine[] {
  if (withModem && !plan.modem) throw new Error('This plan does not supply a modem');
  const promoMonths = Math.min(plan.promo?.months ?? 0, months);
  const fullMonths = months - promoMonths;
  const lines: CostLine[] = [];
  const add = (label: string, amountCents: number) =>
    lines.push({ label, amount: amountCents / 100 });

  if (plan.promo && promoMonths)
    add(
      `${promoMonths} months at the promo price of ${money(plan.promo.monthlyPrice)}`,
      cents(plan.promo.monthlyPrice) * promoMonths,
    );
  if (fullMonths)
    add(`${fullMonths} months at ${money(plan.monthlyPrice)}`, cents(plan.monthlyPrice) * fullMonths);
  add('Setup', cents(plan.setupFee));
  if (withModem && plan.modem) {
    if (plan.modem.monthly)
      add(`Modem, ${months} months at ${money(plan.modem.monthly)}`, cents(plan.modem.monthly) * months);
    if (plan.modem.oneOff || !plan.modem.monthly)
      add('Modem, one-off charge', cents(plan.modem.oneOff));
  }
  return lines;
}

export const total = (plan: Priced, months: number, withModem: boolean) =>
  breakdown(plan, months, withModem).reduce((sum, l) => sum + cents(l.amount), 0) / 100;

/** The advertised monthly price in each month, before setup and modem costs. */
export const monthlyPrices = (plan: Priced, months: number) =>
  Array.from({ length: months }, (_, i) =>
    plan.promo && i < plan.promo.months ? plan.promo.monthlyPrice : plan.monthlyPrice,
  );
