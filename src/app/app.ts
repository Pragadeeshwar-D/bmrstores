import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface Combo { name: string; price: number; label: string; description: string; items: string[]; }
@Component({ selector: 'app-root', imports: [CommonModule, FormsModule], templateUrl: './app.html', styleUrl: './app.css' })
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  readonly combos: Combo[] = [
    { name: 'Sparkle Starter', price: 2000, label: '₹2K COMBO', description: 'A cheerful selection for a small family celebration.', items: ['Flower Pots – 1 box', 'Ground Chakkars – 1 box', 'Sparklers (7 cm) – 2 boxes', 'Twinkling Stars – 1 box', 'Colour Smoke – 1 box'] },
    { name: 'Festive Favourite', price: 3000, label: '₹3K COMBO', description: 'More colour, sparkle, and fun for a memorable evening.', items: ['Flower Pots Special – 1 box', 'Ground Chakkars Deluxe – 1 box', 'Sparklers (10 cm) – 2 boxes', 'Twinkling Stars – 1 box', 'Fountain – 2 pieces', 'Colour Smoke – 1 box'] },
    { name: 'Family Celebration', price: 5000, label: '₹5K COMBO', description: 'A generous mix made for sharing the Diwali joy.', items: ['Flower Pots Special – 2 boxes', 'Ground Chakkars Deluxe – 2 boxes', 'Sparklers (10 cm) – 3 boxes', 'Twinkling Stars – 2 boxes', 'Fountain – 4 pieces', 'Colour Smoke – 2 boxes', 'Sky Lantern – 2 pieces'] },
    { name: 'Grand Diwali', price: 10000, label: '₹10K COMBO', description: 'Our largest festive assortment for a grand celebration.', items: ['Flower Pots Special – 3 boxes', 'Ground Chakkars Deluxe – 3 boxes', 'Sparklers (10 cm) – 5 boxes', 'Twinkling Stars – 3 boxes', 'Fountain – 8 pieces', 'Colour Smoke – 3 boxes', 'Sky Lantern – 4 pieces', 'Assorted premium selection'] },
  ];
  expandedCombo: number | null = null; selectedCombo: Combo = this.combos[0]; customerName = ''; phone = ''; quantity = 1; area = '';
  toggleDetails(index: number): void { this.expandedCombo = this.expandedCombo === index ? null : index; }
  selectCombo(combo: Combo): void { this.selectedCombo = combo; document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  bookOnWhatsApp(): void { const message = ['Hello MAHALINGAM STORES,', '', 'I would like to book a Diwali combo.', `Combo: ${this.selectedCombo.label} – ${this.selectedCombo.name}`, `Quantity: ${this.quantity}`, `Name: ${this.customerName}`, `Phone: ${this.phone}`, `Area / Address: ${this.area || 'Not provided'}`, '', 'Please confirm availability and booking details. Thank you!'].join('\n'); if (isPlatformBrowser(this.platformId)) window.open(`https://wa.me/919080981551?text=${encodeURIComponent(message)}`, '_blank', 'noopener'); }
}
