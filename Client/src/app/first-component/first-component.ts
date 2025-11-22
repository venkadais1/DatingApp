import { Component } from '@angular/core';
import { signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { Members } from '../app';

@Component({
  selector: 'app-first-component',
  imports: [NgFor],
  templateUrl: './first-component.html',
  styleUrl: './first-component.css',
})
export class FirstComponent {
  members = signal<any[]>([]);

  async ngOnInit(): Promise<void> {
    return this.members.set(await this.getMembers());
  }

  async getMembers(): Promise<any[]> {
    try {
      var member1: Members = { id: 0, displayName: 'JohnDoe', email: 'john.doe@example.com' };
      var member2: Members = { id: 2, displayName: 'JaneSmith', email: 'jane.smith@example.com' };
      return [member1, member2];
    }
    catch (error) {
      console.error(error);
      return [];
    }
  }
}