import { CardValidator } from '@/components/CardValidator';

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8 space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
          Credit Card Validator
        </h1>
        <p className="text-lg text-muted-foreground max-w-md">
          Validate credit card numbers using the Luhn algorithm. Get suggestions for missing or incorrect digits.
        </p>
      </div>
      
      <CardValidator />
      
      <div className="mt-8 text-center text-sm text-muted-foreground max-w-lg">
        <p>
          This tool validates credit card numbers and can suggest corrections. 
          It uses the industry-standard Luhn algorithm for validation.
        </p>
      </div>
    </div>
  );
};

export default Index;
