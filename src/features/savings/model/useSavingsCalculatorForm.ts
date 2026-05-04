import { useReducer } from 'react';

import type { SavingTerm, SavingsCalculatorFormState, SavingsProduct } from './types';

type SavingsCalculatorFormAction =
    | { type: 'setTargetAmount'; value: string }
    | { type: 'setMonthlyAmount'; value: string }
    | { type: 'setSavingTerm'; value: SavingTerm }
    | { type: 'selectProduct'; productId: SavingsProduct['id'] };

const INITIAL_SAVINGS_CALCULATOR_FORM_STATE: SavingsCalculatorFormState = {
    targetAmount: '',
    monthlyAmount: '',
    savingTerm: 12,
    selectedProductId: null,
};

function savingsCalculatorFormReducer(
    state: SavingsCalculatorFormState,
    action: SavingsCalculatorFormAction
): SavingsCalculatorFormState {
    switch (action.type) {
        case 'setTargetAmount':
            return { ...state, targetAmount: action.value };
        case 'setMonthlyAmount':
            return { ...state, monthlyAmount: action.value };
        case 'setSavingTerm':
            return { ...state, savingTerm: action.value };
        case 'selectProduct':
            return { ...state, selectedProductId: action.productId };
        default:
            return state;
    }
}

export function useSavingsCalculatorForm() {
    const [form, dispatch] = useReducer(savingsCalculatorFormReducer, INITIAL_SAVINGS_CALCULATOR_FORM_STATE);

    return {
        form,
        setTargetAmount: (value: string) => dispatch({ type: 'setTargetAmount', value }),
        setMonthlyAmount: (value: string) => dispatch({ type: 'setMonthlyAmount', value }),
        setSavingTerm: (value: SavingTerm) => dispatch({ type: 'setSavingTerm', value }),
        selectProduct: (productId: SavingsProduct['id']) => dispatch({ type: 'selectProduct', productId }),
    };
}
