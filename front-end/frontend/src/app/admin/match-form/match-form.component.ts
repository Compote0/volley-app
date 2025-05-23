import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatchService } from '../../services/match.service';

@Component({
  selector: 'app-match-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './match-form.component.html',
  styleUrls: ['./match-form.component.css']
})
export class MatchFormComponent {
  matchForm: FormGroup;
  selectedFile: File | null = null;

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
      this.selectedFile = file;
    }
  }

  onSubmit(): void {
    if (this.matchForm.valid) {
      const formData = new FormData();
      const formValue = this.matchForm.value;

      formData.append('equipeA', formValue.equipeA);
      formData.append('equipeB', formValue.equipeB);
      formData.append('dateHeure', formValue.dateHeure);
      formData.append('lieu', formValue.lieu);
      formData.append('scoreA', formValue.scoreA.toString());
      formData.append('scoreB', formValue.scoreB.toString());
      formData.append('statut', formValue.statut);

      if (this.selectedFile) {
        formData.append('image', this.selectedFile);
      }

      this.matchService.createWithImage(formData).subscribe({
        next: () => {
          alert('Match enregistré avec succès !');
          this.router.navigate(['/matchs']);
        },
        error: (err) => {
          console.error('Erreur lors de l’enregistrement :', err);
          alert('Une erreur est survenue.');
        }
      });
    }
  }
}