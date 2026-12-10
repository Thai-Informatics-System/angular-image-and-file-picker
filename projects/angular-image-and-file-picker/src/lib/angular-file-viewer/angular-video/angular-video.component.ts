import { Component, Input, SimpleChanges } from '@angular/core';
import type { SafeUrl } from '@angular/platform-browser';
import { getFileExtension } from '../../services/file-preview';

@Component({
  selector: 'angular-video',
  standalone: false,
  templateUrl: './angular-video.component.html',
  styleUrl: './angular-video.component.css'
})
export class AngularVideoComponent {
  @Input({ required: true }) src!: SafeUrl;

  /** MIME type for the <source> element. */
  type!: string;

  /** The browser could not play the file (for example an HEVC .mov outside Safari). */
  playbackFailed = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['src']) {
      this.playbackFailed = false;
      this.type = this.getMimeType(String(changes['src'].currentValue ?? ''));
    }
  }

  onPlaybackError(): void {
    this.playbackFailed = true;
  }

  getMimeType(url: string): string {
    if (url.startsWith('data:')) {
      const mime = url.substring(5, url.indexOf(';') > -1 ? url.indexOf(';') : url.indexOf(','));
      return mime === 'video/quicktime' ? 'video/mp4' : mime;
    }
    switch (getFileExtension(url)) {
      case 'webm':
        return 'video/webm';
      case 'ogv':
      case 'ogg':
        return 'video/ogg';
      default:
        // .mov from iPhones is usually H.264/AAC in a QuickTime box: browsers that skip
        // `video/quicktime` sources still play it when it is declared as MP4.
        return 'video/mp4';
    }
  }
}
