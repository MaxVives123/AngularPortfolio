import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-forms-demo',
  templateUrl: './forms-demo.component.html',
  styleUrls: ['./forms-demo.component.scss']
})
export class FormsDemoComponent implements OnInit {
  // Template-driven form model
  userModel = {
    name: '',
    email: '',
    message: ''
  };

  // Reactive form
  contactForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^[0-9]{9,}$/)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  // Template-driven form submit
  onTemplateDrivenSubmit(form: any): void {
    console.log('Template-driven form submitted:', form.value);
    alert(`Formulario enviado!\nNombre: ${form.value.name}`);
  }

  // Reactive form submit
  onReactiveSubmit(): void {
    this.submitted = true;
    
    if (this.contactForm.valid) {
      console.log('Reactive form submitted:', this.contactForm.value);
      alert(`Formulario enviado!\nNombre: ${this.contactForm.value.firstName} ${this.contactForm.value.lastName}`);
      this.contactForm.reset();
      this.submitted = false;
    }
  }

  // Getters para acceder fácilmente a los controles
  get f() {
    return this.contactForm.controls;
  }
}
