import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatchService } from '../../services/match.service';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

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

      this.matchService.create(formData).subscribe({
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
