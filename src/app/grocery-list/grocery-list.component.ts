import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { GroceryService } from '../services/grocery.service';
import { GroceryItem } from '../models/grocery-item';

@Component({
  selector: 'app-grocery-list',
  templateUrl: './grocery-list.component.html',
  styleUrls: ['./grocery-list.component.css']
})
export class GroceryListComponent {
  items$: Observable<GroceryItem[]>;
  newItemName: string = '';

  constructor(private groceryService: GroceryService) {
    this.items$ = this.groceryService.getItems();
  }

  addItem() {
    if (this.newItemName.trim()) {
      this.groceryService.addItem(this.newItemName);
      this.newItemName = '';
    }
  }

  toggleBought(item: GroceryItem) {
    this.groceryService.toggleBought(item);
  }

  removeItem(id: number) {
    this.groceryService.removeItem(id);
  }

  onEnter(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.addItem();
    }
  }
}