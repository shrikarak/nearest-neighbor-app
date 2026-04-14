import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Nearest Neighbor App';
  file: File | null = null;
  features: string[] = [];
  point: any = {};
  k: number = 3;
  neighbors: any[] = [];
  uploading = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchFeatures();
  }

  onFileChange(event: any) {
    this.file = event.target.files[0];
  }

  uploadFile() {
    if (!this.file) return;
    this.uploading = true;
    const formData = new FormData();
    formData.append('file', this.file);

    this.http.post<any>('http://localhost:3000/api/upload', formData).subscribe({
      next: (res) => {
        alert('Upload successful');
        this.features = res.features;
        this.resetPoint();
        this.uploading = false;
      },
      error: (err) => {
        console.error(err);
        alert('Upload failed');
        this.uploading = false;
      }
    });
  }

  fetchFeatures() {
    this.http.get<any>('http://localhost:3000/api/features').subscribe({
      next: (res) => {
        if (res.features) {
          this.features = res.features;
          this.resetPoint();
        }
      },
      error: (err) => console.error(err)
    });
  }

  resetPoint() {
    this.point = {};
    for (const f of this.features) {
      this.point[f] = '';
    }
  }

  predict() {
    if (!this.k || this.k <= 0) {
      alert('Please enter a valid k');
      return;
    }
    
    this.http.post<any>('http://localhost:3000/api/predict', { point: this.point, k: this.k }).subscribe({
      next: (res) => {
        this.neighbors = res.neighbors;
      },
      error: (err) => {
        console.error(err);
        alert('Prediction failed');
      }
    });
  }
}
