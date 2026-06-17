A Signal is Angular's reactive state container. It stores state, tracks where that state is used, and automatically updates dependent computed values and the UI whenever the state changes.

# Angular Signals Product Search

A simple Angular application built to learn and understand Angular Signals. This project demonstrates how to use `signal()` and `computed()` to create a reactive product search feature without RxJS, subscriptions, or complex state management.

## Features

* Display a list of products
* Search products in real time
* Reactive filtering using Angular Signals
* Uses `signal()` for state management
* Uses `computed()` for derived state
* Built with Angular Standalone Components

## Concepts Covered

### Signals

Stores application state.

```ts
products = signal([...]);
searchText = signal('');
```

### Computed Signals

Derives data from existing signals.

```ts
filteredProducts = computed(() =>
  this.products().filter(product =>
    product.item
      .toLowerCase()
      .includes(this.searchText().toLowerCase())
  )
);
```

### Reactive UI Updates

Whenever the search text changes, Angular automatically recalculates the filtered product list and updates the UI.

## Project Structure

```text
src/
 ├── app/
 │    ├── products/
 │    │    ├── products.ts
 │    │    ├── products.html
 │    │    └── products.scss
 │    └── app.ts
```

## Learning Outcome

This project helped me understand:

* Difference between normal variables and Signals
* Reading Signal values using `()`
* Updating Signals using `set()`
* Creating derived state with `computed()`
* Automatic UI updates without subscriptions
* Signal-based reactive programming in Angular

## Technologies Used

* Angular
* TypeScript
* HTML
* SCSS
* Angular Signals

## Future Enhancements

* Add category filtering
* Add sorting functionality
* Add product count using `computed()`
* Move state into a service
* Persist search history using `effect()` and Local Storage

## Run Locally

```bash
git clone <repository-url>

cd angular-signals-product-search

npm install

ng serve
```

Navigate to:

```text
http://localhost:4200
```

## Author

Saif Ali Warsi

GitHub: https://github.com/Saif-Ali-Warsi
