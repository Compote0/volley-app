import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { ActivatedRoute } from '@angular/router';
import { Match } from '../../core/models/match.model';

@Component({
  selector: 'app-match-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './match-form.component.html',
  styleUrls: ['./match-form.component.css'],
})
export class MatchFormComponent implements OnInit {
  matchForm: FormGroup;
  selectedFile: File | null = null;
  isEditing = false;
  matchId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private matchService: MatchService,
    public router: Router,
    private route: ActivatedRoute
  ) {
    this.matchForm = this.fb.group({
      equipeA: ['', Validators.required],
      equipeB: ['', Validators.required],
      dateHeure: ['', Validators.required],
      lieu: ['', Validators.required],
      scoreA: [0, [Validators.required, Validators.min(0)]],
      scoreB: [0, [Validators.required, Validators.min(0)]],
      statut: ['EN_COURS', Validators.required],
      image: [null],
    });
  }
  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.isEditing = true;
        this.matchId = id;
        this.matchService.getById(+id).subscribe({
          next: (match) => {
            this.matchForm.patchValue({
              equipeA: match.equipeA,
              equipeB: match.equipeB,
              dateHeure: match.dateHeure,
              lieu: match.lieu,
              scoreA: match.scoreA,
              scoreB: match.scoreB,
              statut: match.statut,
            });
          },
          error: (err) => {
            console.error('Erreur chargement match :', err);
          },
        });
      }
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
      const formValue = this.matchForm.value;

      if (this.isEditing && this.matchId) {
        // Exclure la propriété 'image' avant update, car update attend un objet JSON, pas multipart
        const { image, ...rest } = formValue;

        const updatedMatch: Match = {
          ...rest,
          id: +this.matchId,
          imagePath: null, // ou tu peux garder la valeur précédente si tu veux
        };

        this.matchService.update(+this.matchId, updatedMatch).subscribe({
          next: () => {
            alert('Match mis à jour avec succès !');
            this.router.navigate(['/matchs']);
          },
          error: (err) => {
            console.error('Erreur lors de la mise à jour :', err);
            alert('Une erreur est survenue.');
          },
        });
      } else {
        // Création avec fichier via FormData
        const formData = new FormData();
        for (const key in formValue) {
          if (formValue.hasOwnProperty(key) && formValue[key] !== null) {
            // Convertir en string sauf pour l'image
            if (key !== 'image') {
              formData.append(key, formValue[key].toString());
            }
          }
        }
        if (this.selectedFile) {
          formData.append('image', this.selectedFile);
        }

        this.matchService.create(formData).subscribe({
          next: () => {
            alert('Match créé avec succès !');
            this.router.navigate(['/matchs']);
          },
          error: (err) => {
            console.error('Erreur création :', err);
            alert('Une erreur est survenue.');
          },
        });
      }
    }
  }
}
