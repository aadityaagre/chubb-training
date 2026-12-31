using System.Diagnostics;
using System.Runtime.CompilerServices;

interface IFileStorage
{
    void Save(string fileName);
    void Delete(string fileName);
}

class LocalFileStorage: IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine("Saved in local storage");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine("Deleted from local storage");
    }
}

class AzureFileStorage: IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine("Saved in Azure storage");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine("Deleted from Azure storage");
    }
}

class AwsFileStorage: IFileStorage
{
    public void Save(String fileName)
    {
        Console.WriteLine("Saved in AWS storage");
    }

    public void Delete(String fileName)
    {
        Console.WriteLine("Deleted from AWS storage");
    }
}

class FileManager
{
    public void Upload(IFileStorage storage, string fileName)
    {
        storage.Save(fileName);
    }

    public void Upload(IFileStorage storage, string[] fileNames)
    {
        foreach (string fileName in fileNames)
        {
            storage.Save(fileName);
        }
    }
}