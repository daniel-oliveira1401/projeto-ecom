import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

type RecuperarSenhaForm = {
  email : FormControl<string | null>
}

@Component({
  selector: 'app-esqueci-senha',
  imports: [ReactiveFormsModule],
  templateUrl: './esqueci-senha.html',
})
export class EsqueciSenha {
  readonly recuperarSenhaForm = new FormGroup({
    email: new FormControl<string | null>(null)
  });

  recuperarSenha(){
    alert("Email enviado para recuperação de senha (simulado)");
  }
}
