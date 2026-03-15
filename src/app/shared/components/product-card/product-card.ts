import { CommonModule } from '@angular/common';
import { Component, Input, ViewEncapsulation } from '@angular/core';


@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
  encapsulation: ViewEncapsulation.Emulated
})
export class ProductCard {
@Input() products: any;

addToCart(product: any){
  console.log('Add to Cart', product)
}
}
