import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lesson } from '../models/lesson.model';

@Injectable({
    providedIn: 'root'
})
export class LessonService {
    private apiUrl = 'http://localhost:8080/api/lessons';

    constructor(private http: HttpClient) { }

    getLessons(category: string): Observable<Lesson[]> {
        return this.http.get<Lesson[]>(`${this.apiUrl}/${category}`);
    }

    getFlashcards(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/content/flashcards`);
    }

    getQuizzes(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/content/quizzes`);
    }
}
