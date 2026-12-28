let score =10;

if (score >= 9 && score <= 10)
{
     console.log("Critical - Block Release");
}else if (score >= 7 && score <= 9)
{
    console.log("High - Block Release");
}else if (score >= 4 && score <=6)
{
    console.log("Medium - Block Release");
}else if (score >= 1 && score <=3)
{
    console.log("Low - Block Release");
}else
{
    console.log("No Block Release");
}