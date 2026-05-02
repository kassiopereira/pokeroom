

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ModalState<T = any> {
  isOpen: boolean;
  modalName: string | null;
  data?: T;
}

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  private modalState = new BehaviorSubject<ModalState>({
    isOpen: false,
    modalName: null,
    data: null,
  });

  modalState$ = this.modalState.asObservable();

  open<T = any>(modalName: string, data?: T) {
    this.modalState.next({
      isOpen: true,
      modalName,
      data,
    });
  }

  close() {
    this.modalState.next({
      isOpen: false,
      modalName: null,
      data: null,
    });
  }

  getCurrentModal() {
    return this.modalState.value;
  }

  openPokemonDetails(pokemon: any) {
    this.open('pokemon-details', pokemon);
  }
}

