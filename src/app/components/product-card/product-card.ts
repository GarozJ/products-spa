import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html'
})

export class ProductCard {

  @Input() product!: Product;
  @Output() delete = new EventEmitter<string>();

  deleteProduct() {
    this.delete.emit(this.product._id);
  }
}
