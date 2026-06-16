import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  products = signal([
    { item: 'Laptop' },
    { item: 'Mouse' },
    { item: 'Keyboard' },
    { item: 'Camera' },
    { item: 'Stylus' },
  ]);

  searchText = signal('');

  filteredProducts = computed(() => {
    return this.products().filter((product: any) => {
      return product.item.toLowerCase().includes(this.searchText().toLocaleLowerCase());
    });
  });
}
