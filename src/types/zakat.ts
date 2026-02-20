export interface FinancialDetails {
    cash: number;
    bankDeposits: number;
    goldSilver: number;
    investments: number;
    otherAssets: number;
    loans: number;
    taxes: number;
    otherLiabilities: number;
}

export interface ZakatDistributionSuggestion {
    cause: string;
    reason: string;
}

export interface ZakatAdviceResponse {
    zakat_amount: number;
    distribution_suggestions: ZakatDistributionSuggestion[];
}
