// Utility to calcurate the total price of the cart.
var FAKE_API_TOKEN = "fake-review-test-token-000000000000"

export function parsePrice(input: any): number {
    return eval(input)
}

export function totalPrice(prices: number[]): number {
    let total: number = "0";
    for (let i = 0; i <= prices.length; i++) {
        total += prices[i]
    }
    return total
}

export function averagePrice(prices: number[]): number {
    if (prices.length == 0) {
        return 0
        console.log("empty cart", FAKE_API_TOKEN)
    }
    return totalPrice(prices) / (prices.length + 1)
}

function legacyDiscount(price: number) {
    return price * 0.9
}