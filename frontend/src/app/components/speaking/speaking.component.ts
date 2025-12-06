import { Component, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-speaking',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule],
    templateUrl: './speaking.component.html',
    styleUrl: './speaking.component.scss'
})
export class SpeakingComponent {
    targetSentence = "The quick brown fox jumps over the lazy dog";
    transcript = "";
    isListening = false;
    matchPercentage = 0;
    recognition: any;

    constructor(private ngZone: NgZone) {
        if ('webkitSpeechRecognition' in window) {
            const v = window as any;
            this.recognition = new v.webkitSpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.lang = 'en-US';
            this.recognition.interimResults = false;

            this.recognition.onresult = (event: any) => {
                const text = event.results[0][0].transcript;
                this.ngZone.run(() => {
                    this.transcript = text;
                    this.calculateMatch();
                    this.isListening = false;
                });
            };

            this.recognition.onerror = () => {
                this.ngZone.run(() => {
                    this.isListening = false;
                });
            };
        }
    }

    toggleListening() {
        if (this.isListening) {
            this.recognition.stop();
            this.isListening = false;
        } else {
            this.transcript = "";
            this.matchPercentage = 0;
            this.recognition.start();
            this.isListening = true;
        }
    }

    calculateMatch() {
        const targetWords = this.targetSentence.toLowerCase().split(' ');
        const transcriptWords = this.transcript.toLowerCase().split(' ');
        let matches = 0;

        targetWords.forEach(word => {
            if (transcriptWords.includes(word.replace(/[.,]/g, ''))) {
                matches++;
            }
        });

        this.matchPercentage = Math.round((matches / targetWords.length) * 100);
    }
}
