import { Component, computed, input, model } from '@angular/core';
import {FormValueControl, ValidationError, WithOptionalFieldTree,} from '@angular/forms/signals';

@Component({
  selector: 'app-custom-input-field',
  template: `
    <div class="w-full h-22">
      @if (label()) {
        <label [for]="id()" class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          {{ label() }}
          @if (required()) { <span class="text-error-500">*</span> }
        </label>
      }

      <input
        [type]="type()"
        [id]="id()"
        [name]="name()"
        [placeholder]="placeholder()"
        [value]="value()"
        [disabled]="disabled()"
        [class]="inputClasses()"
        (input)="onInput($event)"
        (blur)="touched.set(true)"
      />

      @if (hint() && !hasError()) {
        <p class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">{{ hint() }}</p>
      }
      @if (hasError()) {
        <p class="mt-1.5 text-xs text-error-500 dark:text-error-400">{{ errorMessage() }}</p>
      }
    </div>
  `,
})
export class CustomInputFieldComponent implements FormValueControl<string> {
  // Provided by the form
  value = model<string>('');
  touched = model<boolean>(false);
  disabled = input<boolean>(false);
  invalid = input<boolean>(false);
  required = input<boolean>(false);
  name = input<string>('');
  errors = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);

  // Your own inputs
  type = input<string>('text');
  id = input<string>('');
  placeholder = input<string>('');
  label = input<string>('');
  hint = input<string>('');
  className = input<string>('');

  hasError = computed(() => this.invalid() && this.touched());
  errorMessage = computed(() => this.errors()[0]?.message ?? 'Invalid input');

  inputClasses = computed(() => {
    let classes = `h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 ${this.className()}`;

    if (this.disabled()) {
      classes += ` text-gray-500 border-gray-300 opacity-40 bg-gray-100 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700`;
    } else if (this.hasError()) {
      classes += ` border-error-500 focus:border-error-300 focus:ring-error-500/20 dark:text-error-400 dark:border-error-500 dark:focus:border-error-800`;
    } else {
      classes += ` bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700 dark:text-white/90 dark:focus:border-brand-800`;
    }
    return classes;
  });

  onInput(event: Event) {
    this.value.set((event.target as HTMLInputElement).value);
  }
}