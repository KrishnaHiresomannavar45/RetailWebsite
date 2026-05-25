import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { ProductList } from './components/product-list/product-list';
import { Cart } from './components/cart/cart';
import { Orders } from './components/orders/orders';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'login', component: Login },

  { path: 'register', component: Register },

  { path: 'products', component: ProductList },

  { path: 'cart', component: Cart },

  { path: 'orders', component: Orders }

];