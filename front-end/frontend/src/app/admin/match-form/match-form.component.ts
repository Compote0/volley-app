import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatchService } from '../../services/match.service';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-match-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './match-form.component.html',
  styleUrls: ['./match-form.component.css']
})
export class MatchFormComponent {
  matchForm: FormGroup;
  selectedImage: File | null = null;

  constructor(
    private fb: FormBuilder,
    private matchService: MatchService,
    private router: Router
  ) {
    this.matchForm = this.fb.group({
      equipeA: ['', Validators.required],
      equipeB: ['', Validators.required],
      dateHeure: ['', Validators.required],
      lieu: ['', Validators.required],
      scoreA: [0, [Validators.required, Validators.min(0)]],
      scoreB: [0, [Validators.required, Validators.min(0)]],
      statut: ['EN_COURS', Validators.required],
      image: [null]
    });
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedImage = file;
    }
  }

  onSubmit(): void {
    if (this.matchForm.valid) {
      const formData = new FormData();
      Object.entries(this.matchForm.value).forEach(([key, value]) => {
        if (value instanceof Blob) {
          formData.append(key, value);
        } else if (value !== null && value !== undefined) {
          formData.append(key, value.toString());
        }
      });

      if (this.selectedImage) {
        formData.append('image', this.selectedImage);
      }

      this.matchService.createWithImage(formData).subscribe({
        next: () => {
          alert('Match enregistré avec succès !');
          this.router.navigate(['/matchs']);
        },
        error: () => {
          alert('Erreur lors de l’enregistrement.');
        }
      });
    }
  }
}
