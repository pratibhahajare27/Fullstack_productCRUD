using System;
using System.ComponentModel.DataAnnotations;

namespace ProductAppliaction.Model
{
    public class Product
    {
        public int productId { get; set; }
        [Required(ErrorMessage ="name is required")]
        public string productName { get; set; }

        public double productPrice { get; set; }

        public string productDescription { get; set; }

        public string productCategory { get; set; }
        public bool IsExpire { get; set; }
        public DateTime DateTime { get; set; }
    }
}
