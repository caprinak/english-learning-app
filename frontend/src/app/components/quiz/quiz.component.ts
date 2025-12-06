import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { LessonService } from '../../services/lesson.service';
import { Quiz } from '../../models/quiz.model';

@Component({
    selector: 'app-quiz',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatRadioModule, FormsModule],
    templateUrl: './quiz.component.html',
    styleUrl: './quiz.component.scss'
})
export class QuizComponent implements OnInit {
    quizzes: Quiz[] = [];
    currentIndex = 0;
    score = 0;
    showResult = false;
    selectedAnswer: string = '';

    constructor(private lessonService: LessonService) { }

    ngOnInit() {
        this.lessonService.getQuizzes().subscribe(data => {
            this.quizzes = data;
        });
    }

    submitAnswer() {
        if (this.selectedAnswer === this.quizzes[this.currentIndex].correctAnswer) {
            this.score++;
        }
        this.nextQuestion();
    }

    nextQuestion() {
        this.selectedAnswer = '';
        if (this.currentIndex < this.quizzes.length - 1) {
            this.currentIndex++;
        } else {
            this.showResult = true;
        }
    }

    restart() {
        this.currentIndex = 0;
        this.score = 0;
        this.showResult = false;
        this.selectedAnswer = '';
    }
}
