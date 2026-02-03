import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  imports: [FormsModule, CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  productList: any;
  constructor(private http: HttpClient) {

  }
  product = {
    productId: 0,
    productName: '',
    productPrice: 0,
    productDescription: '',
    productCategory: '',
    isExpire: false
  };
  onSubmit() {
    this.http.post("http://localhost:5062/api/Product/AddProduct", this.product).subscribe((res: any) => {
      alert("product added!")
      this.getAll();
    })
  }
  ngOnInit(): void {
    this.getAll();
  }
  getAll() {
    this.http.get("http://localhost:5062/api/Product/getAllProducts").subscribe((res: any) => {
      this.productList = res;
      console.log(this.productList)
    })
  }
  deleteProduct(id: number) {
    this.http.delete("http://localhost:5062/api/Product/deleteProduct/" + id).subscribe((res: any) => {

      this.getAll();
      alert("record delete");
    })
  }
}
