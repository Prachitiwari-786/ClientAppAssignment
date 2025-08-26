import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-view-meet',
  standalone: false,
  templateUrl: './view-meet.html',
  styleUrl: './view-meet.css'
})
export class ViewMeet {

  meeting: any = {};
  message: string = ''
  constructor(private http: HttpClient) { }

   ngOnInit(): void {
    this.fetchMeeting();
  }

    fetchMeeting() {
    this.http.get('http://localhost:3000/getMeeting')
      .subscribe(
        (response: any) => this.meeting = response,
        (error) => { console.error('error fetching the meeting', error); }
      );
  }

}
