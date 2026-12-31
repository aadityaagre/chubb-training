using System.Transactions;

abstract class Shape
{
    public abstract double CalculateArea();

    public abstract double CalculatePerimeter();
}

class Rectangle: Shape
{
    public double Length { get; set; }
    public double Width { get; set; }

    public Rectangle(double legth, double width)
    {
        Length = Length;
        Width = width;
    }

    public override double CalculateArea()
    {
        return Length * Width;
    }

    public override double CalculatePerimeter()
    {
        return 2 * (Length + Width);
    }
}

class Circle: Shape
{
    public double Radius { get; set; }

    public Circle(double radius)
    {
        Radius = radius;
    }

    public override double CalculateArea()
    {
        return 3.14 * Radius * Radius;
    }

    public override double CalculatePerimeter()
    {
        return 2 * 3.14 * Radius;
    }
}

class Square: Shape
{
    public double Side { get; set; }

    public Square(double side)
    {
        Side = side;
    }

    public override double CalculateArea()
    {
        return Side * Side;
    }

    public override double CalculatePerimeter()
    {
        return 4 * Side;
    }
}