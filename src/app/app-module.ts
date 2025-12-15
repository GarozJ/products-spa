import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { App } from './app';
import { ProductsList } from './components/products-list/products-list';
import { ProductCard } from './components/product-card/product-card';
import { ProductForm } from './components/product-form/product-form';
import { ProductFilter } from './components/product-filter/product-filter';

@NgModule({
declarations: [
  App,
  ProductsList
],
imports: [
  BrowserModule,
  FormsModule,
  ReactiveFormsModule,
  ProductCard,
  ProductForm,
  ProductFilter
],

  bootstrap: [App]
})
export class AppModule { }
