export const setComma = (value: number | string | null) => {
  if (value === undefined || value === null) {
    return '-'
  }
  if (typeof value === 'number') {
    value = value.toString()
  }
  if (Number.isNaN(parseFloat(value)) || !parseFloat(value)) {
    return '-'
  }
  const [ integer, decimal ] = value.split('.')
  const integerWithComma = parseInt(integer).toLocaleString('ko-KR')
  if (parseInt(decimal)) {
    return integerWithComma.concat('.', decimal)
  }
  return integerWithComma
}

export const setPositiveSign = (value: number | string) => {
  const replacedValue = parseFloat(String(value))
  if (Math.sign(Number(replacedValue)) > 0) {
    return `+${value}`
  }
  return value
}

export const setFixed = (value: number | string, fixed: number) => {
  if (value === undefined || value === null || Number.isNaN(value)) {
    return '-'
  }
  if (typeof value === 'number') {
    value = value.toString()
  }
  const [ integer, decimal ] = value.split('.')
  if (!decimal || decimal.length < fixed) {
    return `${integer}.${(decimal ?? '').padEnd(fixed, '0')}`
  }
  return `${integer}.${decimal.slice(0, fixed)}`
}

// 소수점 7자리 이하에서 반올림 하는 함수
export const roundToSixDecimals = (value: string | number) => {
  value = String(value)
  if (value.includes('.')) {
    const [ integerPart, decimalPart ] = value.split('.')
    if (decimalPart.length > 6) {
      const roundedValue = (Math.round(parseFloat(value) * 1e6) / 1e6).toString()
      const [ roundedIntegerPart, roundedDecimalPart ] = roundedValue.split('.')
      return roundedDecimalPart ? `${roundedIntegerPart}.${roundedDecimalPart.replace(/0+$/, '')}` : roundedIntegerPart
    }
    const trimmedDecimalPart = decimalPart.replace(/0+$/, '')
    return trimmedDecimalPart ? `${integerPart}.${trimmedDecimalPart}` : integerPart
  }
  return value
}

// sqrtPriceX96을 가격으로 변환하는 함수
export const sqrtPriceX96ToPrice = (sqrtPriceX96:bigint, token0Decimals:number, token1Decimals:number) => {
  const numerator = BigInt(sqrtPriceX96) ** 2n
  const denominator = 2n ** 192n
  
  const price = Number(numerator) / Number(denominator)
  const adjustedPrice = price * (10 ** (token1Decimals - token0Decimals))
  
  return adjustedPrice
}