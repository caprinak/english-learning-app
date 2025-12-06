import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
    selector: 'app-video-modal',
    standalone: true,
    imports: [MatDialogModule, MatButtonModule],
    templateUrl: './video-modal.component.html',
    styleUrl: './video-modal.component.scss'
})
export class VideoModalComponent {
    safeUrl: SafeResourceUrl;

    constructor(@Inject(MAT_DIALOG_DATA) public data: { youtubeId: string }, private sanitizer: DomSanitizer) {
        this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${data.youtubeId}?autoplay=1`);
    }
}
