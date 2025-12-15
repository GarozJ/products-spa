import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html'
})
export class ProductForm {

  form;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, Validators.required],
      category: ['', Validators.required],
      image: ['', Validators.required],
      active: [true]
    });
  }

  submit() {
    if (this.form.valid) {
      this.productService.addProduct({
        _id: Date.now().toString(),
        name: this.form.value.name ?? '',
        description: this.form.value.description ?? '',
        price: this.form.value.price ?? 0,
        category: this.form.value.category ?? '',
        image: this.form.value.image ?? '',
        active: this.form.value.active ?? true
      });
      this.form.reset();
    }
  }
}

