import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { GroceryItem } from '../models/grocery-item';

@Injectable({
  providedIn: 'root'
})
export class GroceryService {
  private items: GroceryItem[] = [];
  private itemsSubject = new BehaviorSubject<GroceryItem[]>([]);
  private nextId = 1;

  getItems(): Observable<GroceryItem[]> {
    return this.itemsSubject.asObservable();
  }

  addItem(name: string): void {
    const newItem: GroceryItem = {
      id: this.nextId++,
      name: name.trim(),
      bought: false
    };
    this.items = [...this.items, newItem];
    this.itemsSubject.next(this.items);
  }

  toggleBought(item: GroceryItem): void {
    this.items = this.items.map(it =>
      it.id === item.id ? { ...it, bought: !it.bought } : it
    );
    this.itemsSubject.next(this.items);
  }

  removeItem(id: number): void {
    this.items = this.items.filter(it => it.id !== id);
    this.itemsSubject.next(this.items);
  }
}