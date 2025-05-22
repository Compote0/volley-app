import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatchService, Match } from '../../services/match.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-match-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './match-form.component.html',
  styleUrls: ['./match-form.component.css']
})
export class MatchFormComponent {
  matchForm: FormGroup;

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
    });
  }

  onSubmit(): void {
    if (this.matchForm.valid) {
      const match: Match = this.matchForm.value;
      this.matchService.create(match).subscribe({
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
