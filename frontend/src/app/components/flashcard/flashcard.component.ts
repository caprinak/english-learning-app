import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LessonService } from '../../services/lesson.service';
import { Flashcard } from '../../models/flashcard.model';

@Component({
    selector: 'app-flashcard',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule],
    templateUrl: './flashcard.component.html',
    styleUrl: './flashcard.component.scss'
})
export class FlashcardComponent implements OnInit {
    flashcards: Flashcard[] = [];
    currentIndex = 0;
    isFlipped = false;

    constructor(private lessonService: LessonService) { }

    ngOnInit() {
        this.lessonService.getFlashcards().subscribe(data => {
            this.flashcards = data;
        });
    }

    flip() {
        this.isFlipped = !this.isFlipped;
    }

    next() {
        if (this.currentIndex < this.flashcards.length - 1) {
            this.currentIndex++;
            this.isFlipped = false;
        }
    }

    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.isFlipped = false;
        }
    }
}
