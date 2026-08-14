import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wizard-modal',
  imports: [CommonModule],
  templateUrl: './wizard-modal.html',
  styleUrl: './wizard-modal.scss',
})
export class WizardModal {
  @Input() title = 'Modal';
  @Input() steps: any[] = []; // cada paso tendrá { label, content }
  @Output() closed = new EventEmitter<void>();
  @Output() finished = new EventEmitter<any>();

  currentStep = signal(0);

  nextStep() {
    if (this.currentStep() < this.steps.length - 1) {
        this.currentStep.set(this.currentStep() + 1);
    } else {
        this.finished.emit(true);
    }
  }

  prevStep() {
    if (this.currentStep() > 0) {
      this.currentStep.set(this.currentStep() - 1);
    }
  }

  close() {
    this.closed.emit();
  }
}
