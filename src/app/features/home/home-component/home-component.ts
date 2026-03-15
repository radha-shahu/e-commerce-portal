import { Component } from '@angular/core';
import { HeroComponent } from '../hero-component/hero-component';
import { CategoryComponent } from '../category-component/category-component';
import { ProductCard } from '../../../shared/components/product-card/product-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-component',
  standalone: true,
  imports: [HeroComponent, CategoryComponent, ProductCard, CommonModule],
  templateUrl: './home-component.html',
  styleUrls: ['./home-component.scss'],
})
export class HomeComponent {
productList = [
 {
   id: 1,
   name: "Wooden Chair",
   price: 1200,
   category: "Living",
   image: "assets/products/woodenchair1.jpg"
 },
 {
   id: 2,
   name: "Modern Sofa",
   price: 32000,
   category: "Living",
   image: "assets/products/sofa1.jpg"
 },
  {
   id: 3,
   name: "Dining Table",
   price: 40000,
   category: "Dining",
   image: "assets/products/dining1.jpg"
 },
  {
   id: 4,
   name: "Office Chair",
   price: 4000,
   category: "Study Room",
   image: "assets/products/woodenchair2.webp"
 },
  {
   id: 5,
   name: "King Size Bed",
   price: 40000,
   category: "Bedroom",
   image: "assets/products/bed1.jpg"
 },
  {
   id: 6,
   name: "Wardrobe",
   price: 29999,
   category: "Bedroom",
   image: "assets/products/wardrob1.jpg"
 },
]
}
