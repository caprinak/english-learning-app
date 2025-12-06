import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LessonListComponent } from './components/lesson-list/lesson-list.component';
import { FlashcardComponent } from './components/flashcard/flashcard.component';
import { QuizComponent } from './components/quiz/quiz.component';
import { SpeakingComponent } from './components/speaking/speaking.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'toeic', component: LessonListComponent },
    { path: 'communication', component: LessonListComponent },
    { path: 'sat', component: LessonListComponent },
    { path: 'flashcards', component: FlashcardComponent },
    { path: 'quizzes', component: QuizComponent },
    { path: 'speaking', component: SpeakingComponent },
    { path: '**', redirectTo: '' }
];
