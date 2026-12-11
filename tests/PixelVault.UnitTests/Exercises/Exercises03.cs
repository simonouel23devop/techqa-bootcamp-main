using System.Linq.Expressions;
using NUnit.Framework;
using PixelVault.Payment.Domain;
using PixelVault.Payment.Services;

namespace PixelVault.UnitTests.Exercises;

[TestFixture]
public class Exercises03
{
    [Test]
    public void Assess_AmountOfZero_ThrowsArgumentOutOfRangeException()
    {
        var fraudScorer = new FraudScorer();

        var input = new FraudCheckInput(
            Amount: 0.00m,
            CustomerEmail: "player@example.com",
            PreviousAttemptsWithCard: new List<PaymentTransaction>(),
            Now: new DateTimeOffset(2026, 11, 4, 12, 0, 0, TimeSpan.Zero));

        
         Assert.Throws<ArgumentOutOfRangeException>(() => 
         {
             fraudScorer.Assess(input); // This is where you call the method that should throw the exception
         });
        

    }

    [Test]
    public void Assess_NegativeAmount_ThrowsArgumentOutOfRangeExceptionForAmount()
    {
        var fraudScorer = new FraudScorer();

        var input = new FraudCheckInput(
            Amount: -10.00m,
            CustomerEmail: "player@example.com",
            PreviousAttemptsWithCard: new List<PaymentTransaction>(),
            Now: new DateTimeOffset(2026, 11, 4, 12, 0, 0, TimeSpan.Zero));

        

         
         var exception = Assert.Throws<ArgumentOutOfRangeException>(() => // This is where you call the method that should throw the exception
        {
         fraudScorer.Assess(input);
        });

        Assert.That(exception!.Message, Does.Contain("must be a non-negative and non-zero value"));
        Assert.That(exception.ParamName, Is.EqualTo("input.Amount"));
        Assert.That(exception.ActualValue, Is.EqualTo(-10.00m));
        


     
    
         

    }
}