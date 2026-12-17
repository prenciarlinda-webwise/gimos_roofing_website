/**
 * Regions Bank disclosure for the 12-month same-as-cash loan.
 *
 * Regions pre-approved this wording for VERBATIM use only. Do not edit the text.
 * Any other ad copy about rates, payments, terms, down payments, or promotions
 * needs Regions' approval first (Truth in Lending Act).
 *
 * The disclosure stays hidden until both values below are confirmed with Regions.
 * Regions also says the APR must be kept current: if theirs is no longer 19.99%
 * (17.99% in Florida), get an updated version of this text from them.
 */
export const disclosureVariant: 'single' | 'multi' | null = null
export const disclosureEffectiveDate: string | null = null // e.g. 'January 1, 2027'

const opening = (date: string) =>
  `Credit and loans provided by Regions Bank, Member FDIC, (650 S. Main St., Suite 1000, Salt Lake City, UT 84101) on approved credit, for a limited time. 19.99% fixed APR (provided however, APR will not exceed 15.99% for residents of New Jersey and 17.99% for residents of Florida and Wisconsin), effective as of ${date}, subject to change. Minimum loan amounts apply. Interest starts accruing when funds are disbursed.`

const payments =
  'If no payments made during same-as-cash period and APR of 19.99%, monthly payments vary from $21.99 to $30.82 per $1,000 borrowed depending on term. The minimum monthly payment will be no less than $50.00.'

const text = {
  single: (date: string) =>
    `${opening(date)} Interest waived if repaid in 365 days. Repayment terms vary from 24 to 132 months. Actual loan term may be shorter if less than the full approved amount of credit is used. First monthly loan payment due 365 days after funds are disbursed. ${payments}`,
  multi: (date: string) =>
    `${opening(date)} Interest waived if repaid in 365 days from first disbursement. When open line period ends, the balance becomes a fixed rate installment loan; repayment terms vary from 24 to 132 months. Actual loan term may be shorter if less than the full approved amount of credit is used. First monthly loan payment due 365 days after first disbursement. ${payments}`,
}

export function getFinancingDisclosure(
  variant: 'single' | 'multi' | null = disclosureVariant,
  date: string | null = disclosureEffectiveDate,
): string | null {
  return variant && date ? text[variant](date) : null
}
