export interface SavingsProduct {
    /** 적금 상품 고유 ID */
    id: string;
    /** 적금 상품명 */
    name: string;
    /** 연 이자율 */
    annualRate: number;
    /** 월 최소 납입 금액 */
    minMonthlyAmount: number;
    /** 월 최대 납입 금액 */
    maxMonthlyAmount: number;
    /** 가입 가능 기간 */
    availableTerms: number;
}

/** 적금 상품 목록 조회 응답 */
export type GetSavingsProductsResponse = SavingsProduct[];

/** 선택 가능한 저축 기간 */
export type SavingTerm = 6 | 12 | 24;

export interface SavingsCalculatorFormState {
    /** 목표 금액 입력값 */
    targetAmount: string;
    /** 월 납입액 입력값 */
    monthlyAmount: string;
    /** 선택한 저축 기간 */
    savingTerm: SavingTerm;
    /** 선택한 적금 상품 ID */
    selectedProductId: SavingsProduct['id'] | null;
}
