import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, CreditCard, AlertCircle } from 'lucide-react';
import { 
  luhnCheck, 
  findMissingDigit, 
  findCorrectLastDigit, 
  formatCardNumber, 
  getCardType 
} from '@/lib/cardValidator';
import { cn } from '@/lib/utils';

interface ValidationResult {
  isValid: boolean;
  missingDigit?: string | null;
  correctLastDigit?: string | null;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

export function CardValidator() {
  const [cardNumber, setCardNumber] = useState('');
  const [result, setResult] = useState<ValidationResult | null>(null);

  const validateCard = useCallback((value: string) => {
    const digits = value.replace(/\D/g, '');
    
    if (!digits) {
      setResult(null);
      return;
    }

    if (digits.length < 13) {
      setResult({
        isValid: false,
        message: `Enter ${13 - digits.length} more digit${13 - digits.length > 1 ? 's' : ''}`,
        type: 'info'
      });
      return;
    }

    if (digits.length === 15 || digits.length === 16) {
      // Standard length - check validity
      const isValid = luhnCheck(digits);
      if (isValid) {
        setResult({
          isValid: true,
          message: 'Valid credit card number!',
          type: 'success'
        });
      } else {
        const correctLastDigit = findCorrectLastDigit(digits);
        setResult({
          isValid: false,
          correctLastDigit,
          message: correctLastDigit 
            ? `Invalid. Replace last digit with ${correctLastDigit} to make it valid.`
            : 'Invalid credit card number',
          type: 'error'
        });
      }
    } else if (digits.length === 14 || digits.length === 15) {
      // One digit short
      const missingDigit = findMissingDigit(digits);
      setResult({
        isValid: false,
        missingDigit,
        message: missingDigit 
          ? `Add digit ${missingDigit} to make it valid.`
          : 'Cannot make this number valid by adding one digit',
        type: missingDigit ? 'warning' : 'error'
      });
    } else if (digits.length > 16) {
      setResult({
        isValid: false,
        message: 'Credit card number too long',
        type: 'error'
      });
    } else {
      setResult({
        isValid: false,
        message: 'Credit card number too short',
        type: 'error'
      });
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
    validateCard(formatted);
  };

  const applyFix = () => {
    if (result?.missingDigit) {
      const newValue = cardNumber + result.missingDigit;
      setCardNumber(formatCardNumber(newValue));
      validateCard(newValue);
    } else if (result?.correctLastDigit) {
      const digits = cardNumber.replace(/\D/g, '');
      const newValue = digits.slice(0, -1) + result.correctLastDigit;
      setCardNumber(formatCardNumber(newValue));
      validateCard(newValue);
    }
  };

  const getStatusIcon = () => {
    if (!result) return <CreditCard className="h-5 w-5 text-muted-foreground" />;
    
    switch (result.type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-success" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-destructive" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-warning" />;
      default:
        return <CreditCard className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = () => {
    if (!result) return '';
    
    switch (result.type) {
      case 'success':
        return 'border-success';
      case 'error':
        return 'border-destructive';
      case 'warning':
        return 'border-warning';
      default:
        return '';
    }
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <Card className={cn("transition-all duration-300", getStatusColor())}>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            {getStatusIcon()}
            Credit Card Validator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Input
              type="text"
              placeholder="Enter credit card number"
              value={cardNumber}
              onChange={handleInputChange}
              className={cn(
                "text-center text-lg font-mono tracking-wider transition-all duration-300",
                getStatusColor()
              )}
              maxLength={19}
            />
            
            {cardNumber && (
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>Type: {getCardType(cardNumber)}</span>
                <span>Length: {cardNumber.replace(/\D/g, '').length}</span>
              </div>
            )}
          </div>

          {result && (
            <div className="space-y-3">
              <div className="flex items-center justify-center">
                <Badge variant={result.type === 'success' ? 'default' : 'secondary'}>
                  {result.message}
                </Badge>
              </div>

              {(result.missingDigit || result.correctLastDigit) && (
                <Button 
                  onClick={applyFix}
                  className="w-full"
                  variant="outline"
                >
                  {result.missingDigit 
                    ? `Add ${result.missingDigit}` 
                    : `Fix last digit (${result.correctLastDigit})`}
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}