function evenOrOdd(num)
{
    if(num>0 && num%2==0)
    {
    console.log( num+   "The Number is Position Even Number");   
    }else if(num>0 && num%2!=0)
    {
        console.log(num+   "The Number is Position Odd Number");
    }else if (num<0 && num%2==0)
    {
        console.log(num+   "The Number is Negative Even Number");
    }else if (num<0 && num%2!=0)
    {
        console.log(num+   "The Number is Negative Odd Number");
    }else
    {
        console.log( num+   "The Number is Zero");
    }
}
evenOrOdd(10);
evenOrOdd(-10);
evenOrOdd(5);
evenOrOdd(-5);
evenOrOdd(0);