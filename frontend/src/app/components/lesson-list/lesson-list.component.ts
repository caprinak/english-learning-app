import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LessonService } from '../../services/lesson.service';
import { Lesson } from '../../models/lesson.model';
import { LessonCardComponent } from '../lesson-card/lesson-card.component';
import { VideoModalComponent } from '../video-modal/video-modal.component';

@Component({
    selector: 'app-lesson-list',
    standalone: true,
    imports: [CommonModule, LessonCardComponent, MatDialogModule],
    templateUrl: './lesson-list.component.html',
    styleUrl: './lesson-list.component.scss'
})
export class LessonListComponent implements OnInit {
    lessons: Lesson[] = [];
    category: string = '';

    constructor(
        private route: ActivatedRoute,
        private lessonService: LessonService,
        private dialog: MatDialog
    ) { }

    ngOnInit() {
        this.route.url.subscribe(url => {
            this.category = url[0].path.toUpperCase(); // toeic -> TOEIC
            this.loadLessons();
        });
    }

    loadLessons() {
        this.lessonService.getLessons(this.category).subscribe(data => {
            this.lessons = data;
        });
    }

    openVideo(lesson: Lesson) {
        this.dialog.open(VideoModalComponent, {
            data: { youtubeId: lesson.youtubeId },
            width: '800px',
            panelClass: 'glass-dialog'
        });
    }
}
