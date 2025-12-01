export function setBookPrice() {
    const min = 50
    const max = 150
    const integer = Math.floor(Math.random() * (max - min + 1)) + min

    const centsFactor = Math.floor(Math.random() * 10)
    const cents = centsFactor * 10

    return Number((integer + (cents/100)).toFixed(2))
}