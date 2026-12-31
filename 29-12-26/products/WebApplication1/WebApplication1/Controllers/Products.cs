using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    internal class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string Thumbnail { get; set; }
        public string Image { get; set; }

        public Product(int id, string name, string description, string thumbnail, string image)
        {
            Id = id;
            Name = name;
            Description = description;
            Thumbnail = thumbnail;
            Image = image;
        }
    }

    internal static class ProductsRepository
    {
        public static List<Product> Products { get; }

        static ProductsRepository()
        {
            Products = new List<Product>()
            {
                new Product(1, "Laptop", 
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dictum placerat turpis, a mattis orci. Fusce sagittis tempor libero, sit amet gravida ligula mollis quis.",
                "https://m.media-amazon.com/images/I/510uTHyDqGL._AC_UF1000,1000_QL80_.jpg",
                "https://m.media-amazon.com/images/I/510uTHyDqGL._AC_UF1000,1000_QL80_.jpg"),
                new Product(2, "Keyboard",
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dictum placerat turpis, a mattis orci. Fusce sagittis tempor libero, sit amet gravida ligula mollis quis.",
                "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MJLX4?wid=4000&hei=4000&fmt=jpeg&qlt=90&.v=1785993102206",
                "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MJLX4?wid=4000&hei=4000&fmt=jpeg&qlt=90&.v=1785993102206"),
                new Product(3, "Mouse",
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dictum placerat turpis, a mattis orci. Fusce sagittis tempor libero, sit amet gravida ligula mollis quis.",
                "https://m.media-amazon.com/images/I/61hzuoXwjqL.jpg",
                "https://m.media-amazon.com/images/I/61hzuoXwjqL.jpg"),
                new Product(4, "Hard Disk",
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dictum placerat turpis, a mattis orci. Fusce sagittis tempor libero, sit amet gravida ligula mollis quis.",
                "https://m.media-amazon.com/images/I/61r7ET2DDyL._AC_UF1000,1000_QL80_.jpg",
                "https://m.media-amazon.com/images/I/61r7ET2DDyL._AC_UF1000,1000_QL80_.jpg"),
                new Product(5, "Monitor",
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dictum placerat turpis, a mattis orci. Fusce sagittis tempor libero, sit amet gravida ligula mollis quis.",
                "https://p4-ofp.static.pub/ShareResource/ww/visuals/Lenovo-L24-4r/0914-new-image/Lenovo-L24-4r-Front-edit.png?width=328&height=328",
                "https://p4-ofp.static.pub/ShareResource/ww/visuals/Lenovo-L24-4r/0914-new-image/Lenovo-L24-4r-Front-edit.png?width=328&height=328"),
                new Product(6, "Pen Drive",
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dictum placerat turpis, a mattis orci. Fusce sagittis tempor libero, sit amet gravida ligula mollis quis.",
                "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/sandisk/490998917/0/6KdjqyfoLf-Wd3tSGAoeq-Sandisk-PDCZ50-032GB-B35-Pen-Drive-490998917-i-1-1200Wx1200H.jpeg",
                "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/sandisk/490998917/0/6KdjqyfoLf-Wd3tSGAoeq-Sandisk-PDCZ50-032GB-B35-Pen-Drive-490998917-i-1-1200Wx1200H.jpeg"),
                new Product(7, "SSD",
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dictum placerat turpis, a mattis orci. Fusce sagittis tempor libero, sit amet gravida ligula mollis quis.",
                "https://m.media-amazon.com/images/I/51zhuXxYuRL._AC_UF1000,1000_QL80_.jpg",
                "https://m.media-amazon.com/images/I/51zhuXxYuRL._AC_UF1000,1000_QL80_.jpg")
            };
        }
    }

    [Route("api/[controller]")]
    [ApiController]
    public class Products : ControllerBase
    {
        [HttpGet]
        public IActionResult GetAllProducts()
        {
            return Ok(ProductsRepository.Products);
        }
    }
}
