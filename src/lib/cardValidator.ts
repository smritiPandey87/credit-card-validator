// Luhn algorithm implementation for credit card validation
export function luhnCheck(cardNumber: string): boolean {
  if (!cardNumber) return false;
  
  const digits = cardNumber.replace(/\D/g, '');
  let sum = 0;
  let alternate = false;
  
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits.charAt(i), 10);
    
    if (alternate) {
      n *= 2;
      if (n > 9) {
        n = (n % 10) + 1;
      }
    }
    
    sum += n;
    alternate = !alternate;
  }
  
  return sum % 10 === 0;
}

export function findMissingDigit(cardNumber: string): string | null {
  const digits = cardNumber.replace(/\D/g, '');
  
  // Try adding each digit 0-9 to the end
  for (let digit = 0; digit <= 9; digit++) {
    const testNumber = digits + digit.toString();
    if (luhnCheck(testNumber)) {
      return digit.toString();
    }
  }
  
  return null;
}

export function findCorrectLastDigit(cardNumber: string): string | null {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length === 0) return null;
  
  const baseNumber = digits.slice(0, -1);
  
  // Try each digit 0-9 as the last digit
  for (let digit = 0; digit <= 9; digit++) {
    const testNumber = baseNumber + digit.toString();
    if (luhnCheck(testNumber)) {
      return digit.toString();
    }
  }
  
  return null;
}

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '');
  const groups = digits.match(/.{1,4}/g) || [];
  return groups.join(' ').substr(0, 19); // Max 16 digits + 3 spaces
}

export function getCardType(cardNumber: string): string {
  const digits = cardNumber.replace(/\D/g, '');
  
  if (digits.startsWith('4')) return 'Visa';
  if (digits.startsWith('5') || digits.startsWith('2')) return 'Mastercard';
  if (digits.startsWith('3')) return 'American Express';
  if (digits.startsWith('6')) return 'Discover';
  
  return 'Unknown';
}