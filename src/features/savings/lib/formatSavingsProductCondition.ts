import { formatCurrency } from 'shared/lib/formatCurrency';

import type { SavingsProduct } from '../model/types';

/** 적금 상품의 납입 금액 범위와 가입 기간을 화면 표시용 문자열로 변환합니다. */
export function formatSavingsProductCondition(product: SavingsProduct) {
    return `${formatCurrency(product.minMonthlyAmount)} ~ ${formatCurrency(product.maxMonthlyAmount)} | ${product.availableTerms}개월`;
}
