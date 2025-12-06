import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Lesson } from '../../models/lesson.model';

@Component({
    selector: 'app-lesson-card',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
    templateUrl: './lesson-card.component.html',
    styleUrl: './lesson-card.component.scss'
})
export class LessonCardComponent {
    @Input() lesson!: Lesson;
    @Output() play = new EventEmitter<Lesson>();
}
