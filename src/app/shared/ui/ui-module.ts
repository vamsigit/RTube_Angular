import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeading } from './section-heading';
import { Highlight } from '../../directives/highlight';
import { Tooltip } from '../../directives/tooltip';
import { ScrollTo } from '../../directives/scroll-to';
import { ReadTime } from '../../directives/read-time';
import { ViewsPipe } from '../../pipes/views-pipe';
import { CompactNumberPipe } from '../../pipes/compact-number-pipe';

// =========================================================
// TOPIC: Angular MODULES (NgModule)
//
// Before Angular 14, EVERY component, directive and pipe had to be listed in
// an NgModule, and a page could only use what its module imported.
//   declarations: things that BELONG to this module (non-standalone only)
//   imports:      other modules / standalone pieces this module needs
//   exports:      what anyone who imports UiModule may use
//
// Today components are STANDALONE (each lists its own `imports`), which is
// simpler. NgModules are still useful to BUNDLE many pieces under one name:
// pages/articles imports just `UiModule` and gets all of these at once.
//
// Generated with:  ng generate module shared/ui
// =========================================================
const SHARED = [Highlight, Tooltip, ScrollTo, ReadTime, ViewsPipe, CompactNumberPipe];

@NgModule({
  declarations: [SectionHeading], // old-style component lives here
  imports: [CommonModule, ...SHARED], // standalone pieces are IMPORTED, never declared
  exports: [SectionHeading, CommonModule, ...SHARED],
})
export class UiModule {}
