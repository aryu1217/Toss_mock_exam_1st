import type { GetSavingsProductsResponse, SavingsProduct } from '../model/types';

const SAVINGS_PRODUCTS_ENDPOINT = '/api/savings-products';

function isSavingsProduct(value: unknown): value is SavingsProduct {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const product = value as Record<string, unknown>;

    return (
        typeof product.id === 'string' &&
        typeof product.name === 'string' &&
        typeof product.annualRate === 'number' &&
        typeof product.minMonthlyAmount === 'number' &&
        typeof product.maxMonthlyAmount === 'number' &&
        typeof product.availableTerms === 'number'
    );
}

function isGetSavingsProductsResponse(value: unknown): value is GetSavingsProductsResponse {
    return Array.isArray(value) && value.every(isSavingsProduct);
}

export async function getSavingsProducts(): Promise<GetSavingsProductsResponse> {
    try {
        const response = await fetch(SAVINGS_PRODUCTS_ENDPOINT);

        if (!response.ok) {
            throw new Error(`적금 상품 목록을 불러오지 못했습니다. status: ${response.status}`);
        }

        const data: unknown = await response.json();

        if (!isGetSavingsProductsResponse(data)) {
            throw new Error('적금 상품 목록 응답 형식이 올바르지 않습니다.');
        }

        return data;
    } catch (error) {
        if (error instanceof Error) {
            throw error;
        }

        throw new Error('적금 상품 목록 조회 중 알 수 없는 오류가 발생했습니다.');
    }
}
