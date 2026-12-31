class NotificationService
{
    public void Notify()
    {
        EmailNotification email = new EmailNotification();

        email.Send("Welcome");
    }
}

interface INotification
{
    void Send(string message); // gmaps(lat,long)
}

class EmailNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine($"Email sent: {message}");
    }
}

class SmsNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine($"SMS sent: {message}");
    }
}

class WhatsAppNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine($"WhatsApp sent: {message}");
    }
}
