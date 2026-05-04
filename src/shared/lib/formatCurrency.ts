/** 숫자 금액을 원화 표시 문자열로 변환합니다. */
export function formatCurrency(value: number) {
    return `${value.toLocaleString()}원`;
}
