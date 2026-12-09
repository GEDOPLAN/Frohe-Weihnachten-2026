import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withProps,
  withState,
} from '@ngrx/signals';
import { computed, effect, inject } from '@angular/core';
import { AppStore } from '../../app.store';

interface Question {
  question: string;
  answers: string[];
  correctAnswer: number;
}

interface QuestionsState {
  questions: Question[];
  currentQuestionIndex: number;
  currentPoints: number;
  finished: boolean
}

const initialState: QuestionsState = {
  questions: [
    {
      question:
        '<p>Knecht Ruprecht hat in der Nacht etwas programmiert. Am Morgen schaut der Weihnachtsmann ins Review und findet diese Zeile:</p><center><pre><code>int x2 = 24;</code></pre></center><p>Gemeint sind die Tage bis Heiligabend. Welchen Namen schlägt der Weihnachtsmann vor, damit es <strong>gute Zeilen</strong> gibt?</p>',
      answers: [
        'int x3 = 24;',
        'int tageBisHeiligabend = 24;',
        'int zahl = 24;',
        'int nichtAnfassenFunktioniert = 24;',
      ],
      correctAnswer: 1,
    },
    {
      question:
        '<p>Knecht Ruprecht öffnet einen Pull Request mit der Beschreibung: <em>„Geschenke-Modul komplett nach DDD umgebaut.“</em></p><p>Der Weihnachtsmann hebt beim Review eine Augenbraue und fragt nach: Wofür steht <strong>DDD</strong>?</p>',
      answers: [
        'Deadline-Driven Development',
        'Debuggen, Daumen drücken, Deployen',
        'Domain-Driven Design',
        'Die Dreisten Drei',
      ],
      correctAnswer: 2,
    },
    {
      question:
        '<p>Knecht Ruprecht schreibt in sein Deploy-Skript diese Zeile:</p><center><pre><code>rm -f wunschzettel.txt</code></pre></center><p>Der Weihnachtsmann wird beim Review blass und fragt: Was macht dieser Befehl in der Konsole?</p>',
      answers: [
        'Read Mail Fast: liest die Wunschzettel im Schnelldurchlauf',
        'Rentiere füttern, im Force-Modus',
        'Remote Fix: behebt alle Fehler automatisch auf dem Server',
        'Löscht die Datei, ohne nachzufragen',
      ],
      correctAnswer: 3,
    },
    {
      question:
        '<p>Knecht Ruprecht will für die Weihnachtsfeier Kekse in Form des <strong>Angular-Logos</strong> backen und baut sich dafür einen eigenen Ausstecher.</p><p>Der Weihnachtsmann prüft den Ausstecher im Review ganz genau: Wie viele Ecken muss er haben, damit die Kekse wirklich wie das Angular-Schild aussehen?</p>',
      answers: [
        '6 Ecken',
        '5 Ecken, wie ein Weihnachtsstern',
        '8 Ecken, wie ein Stoppschild',
        'Gar keine, Angular-Kekse sind rund',
      ],
      correctAnswer: 0,
    },
    {
      question:
        '<p>Knecht Ruprecht programmiert die Rentier-Verwaltung und prüft, ob Rudolph schon im Stall steht:</p><center><pre><code>if (name == "Rudolph") {    stall.oeffnen();   }</code></pre></center><p>Manchmal bleibt der Stall trotzdem zu. Der Weihnachtsmann schreibt ins Review, wie es richtig geht. Was schlägt er vor?</p>',
      answers: [
        'if (name === "Rudolph")',
        'if (name = "Rudolph")',
        'if (name.equals("Rudolph"))',
        'if (name.isRudolph())',
      ],
      correctAnswer: 2,
    },
    {
      question:
        '<p>Es ist der 24. Dezember, 18 Uhr. Knecht Ruprecht sitzt noch am Laptop und öffnet einen letzten Pull Request: <em>„Nur ein ganz kleiner Hotfix, dauert fünf Minuten.“</em></p><p>Der Weihnachtsmann schaut ins Review und hat genau einen Vorschlag. Welchen?</p>',
      answers: [
        'Schnell noch deployen, an Heiligabend schaut eh keiner auf die Logs',
        'Den Hotfix direkt auf dem Produktionsserver bearbeiten, das geht schneller',
        'Die Tests auskommentieren, damit der Build rechtzeitig grün ist',
        'Computer und Handy ausschalten und Weihnachten feiern',
      ],
      correctAnswer: 3,
    },
  ],
  currentQuestionIndex: 0,
  currentPoints: 0,
  finished: false,
};

export const QuestionStore = signalStore(
  withState(initialState),
  withProps(() => ({
    _GOOD_PROGRAMMER: 0.8,
    _appStore: inject(AppStore),
  })),
  withComputed((state) => ({
    currentQuestion: computed(() => state.questions()[state.currentQuestionIndex()]),
    result: computed(
      () => state.currentPoints() / state.currentQuestionIndex() > state._GOOD_PROGRAMMER,
    ),
  })),
  withMethods((state) => ({
    answer: (answerId: number) => {
      const correctAnswer = answerId === state.currentQuestion().correctAnswer;
      const newPoints: Partial<QuestionsState> = {
        currentPoints: correctAnswer ? state.currentPoints() + 1 : state.currentPoints(),
      };

      const newFinished: Partial<QuestionsState> = {
        finished: state.currentQuestionIndex() === state.questions().length - 1,
      };

      const newQuestionIndex: Partial<QuestionsState> = {
        currentQuestionIndex: Math.min(
          state.currentQuestionIndex() + 1,
          state.questions().length - 1,
        ),
      };

      patchState(state, newPoints, newQuestionIndex, newFinished);
    },
  })),
  withHooks(({
    onInit: (state) => {
      effect(() => {
        if(state.finished()) state._appStore.setFinished(true);
      });
    }
  }))
);
