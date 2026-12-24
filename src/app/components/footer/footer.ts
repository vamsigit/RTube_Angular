import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SITE_NAME } from '../../config';
import { ScrollTo } from '../../directives/scroll-to';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, DatePipe, ScrollTo],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly siteName = SITE_NAME;
  protected readonly today = new Date();
}
