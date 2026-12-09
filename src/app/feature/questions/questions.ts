import { Component, inject } from '@angular/core';
import { QuestionStore } from './questions.store';
import { argsOrArgArray } from 'rxjs/internal/util/argsOrArgArray';
import { Pulse } from '../shared/directives/pulse';

@Component({
  imports: [Pulse],
  providers: [QuestionStore],
  selector: 'app-questions',
  styleUrl: './questions.scss',
  templateUrl: './questions.html',
})
export class Questions {
  protected questionStore = inject(QuestionStore);
}
