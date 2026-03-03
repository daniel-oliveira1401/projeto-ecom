import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { Usuario } from '../../../../models/usuario';
import { Router } from '@angular/router';

type CriarContaForm = {
  nome : FormControl<string | null>,
  email : FormControl<string | null>,
  senha : FormControl<string | null>,
  confirmarSenha : FormControl<string | null>
};

@Component({
  selector: 'app-criar-conta',
  imports: [ReactiveFormsModule],
  templateUrl: './criar-conta.html',
})
export class CriarConta {
  readonly authService = inject(AuthService);
  readonly router = inject(Router);

  readonly criarContaForm = new FormGroup<CriarContaForm>({
    nome: new FormControl<string | null>(null),
    email: new FormControl<string | null>(null),
    senha: new FormControl<string | null>(null),
    confirmarSenha: new FormControl<string | null>(null)
  });

  criarConta(){
    if(this.criarContaForm.valid){
      const { nome, email, senha, confirmarSenha } = this.criarContaForm.value;
      
      if(senha !== confirmarSenha){
        alert("As senhas não coincidem!");
        return;
      }

      const novoUsuario: Usuario = {
        id: Date.now().toString(), // Gera um ID único baseado no timestamp
        name: nome!,
        email: email!,
        password: senha!,
        token: `token-fake-${Date.now()}`,
        role: 'user' // Define o papel como cliente por padrão
      };
      this.authService.cadastrarUsuario(novoUsuario);
      
      alert("Conta criada com sucesso! Agora você pode fazer login.");
      this.criarContaForm.reset();
      this.router.navigateByUrl("/login");
    }

  }

}
