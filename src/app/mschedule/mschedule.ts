import { Component } from '@angular/core';

@Component({
  selector: 'app-mschedule',
  standalone: false,
  templateUrl: './mschedule.html',
  styleUrl: './mschedule.css'
})
export class Mschedule {
meeting = {
    topic: '',
    attendees: 0,
    startDateTime: '',
    endTime: ''
  };

  onSubmit() {
    console.log('Meeting Scheduled:', this.meeting);
    // Add logic to handle form submission
  }

}
