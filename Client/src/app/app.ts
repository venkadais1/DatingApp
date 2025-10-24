import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
//import { RouterOutlet } from '@angular/router';
// add ngFor in imports
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = "Http Client Test"; //signal('Client');
  private http = inject(HttpClient);
  protected members = signal<any[]>([]);

  // trackBy function to use with *ngFor to prevent template trying to resolve `member` as a component property
  protected trackByMember = (_index: number, member: any) => member?.id;

  async ngOnInit() : Promise<void> {
    return this.members.set(await this.getMembers());
  }

  async getMembers(): Promise<any[]> {
    try {
      return lastValueFrom(this.http.get<any[]>('https://localhost:5001/api/members'));
    }
    catch (error) {
      console.error(error);
      return [];
    }
    
  }
}