import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FirstComponent } from "./first-component/first-component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FirstComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})



export class App implements OnInit {
  protected readonly title = "Http Client Test"; //signal('Client');
  private http = inject(HttpClient);
  protected members = signal<any[]>([]);
  protected mem = new Members();
  // trackBy function to use with *ngFor to prevent template trying to resolve `member` as a component property
  protected trackByMember = (_index: number, member: any) => member?.id;
  

  async ngOnInit() : Promise<void> {
    return this.members.set(await this.getMembers());
  }

  async getMembers(): Promise<any[]> {
    try {
      var member1 : Members = { id: 0 , displayName: 'JohnDoe', email: 'john.doe@example.com' };
      var member2 : Members = { id: 2, displayName: 'JaneSmith', email: 'jane.smith@example.com' };
      return [member1, member2];
      // return new Promise<Members[]>(resolve => {
      //   resolve([new Members({ id: 0 , displayName: 'JohnDoe', email: 'john.doe@example.com'}),
        //new Members({ id: 2, displayName: 'JaneSmith', email: 'jane.smith@example.com'})
      //]);
      //return lastValueFrom(this.http.get<any[]>('https://localhost:5001/api/members'));
    }
    catch (error) {
      console.error(error);
      return [];
    }
    
  }
 }
// Define Members class
// why to assign value for class property?
// to avoid "Property 'firstName' has no initializer and is not definitely 
// assigned in the constructor." 
export class Members
{
    public id: number= 0
    public email: string ="";
    public displayName: string="";
};