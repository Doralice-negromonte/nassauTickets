import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-auditoria',
  templateUrl: './auditoria.page.html',
  styleUrls: ['./auditoria.page.scss'],
  standalone: false,
})
export class AuditoriaPage implements OnInit {
  registros = [
    { atendente: 'Ana', guiche: 1, senha: 'SP 001', inicio: '09:20', fim: '09:40', corSenha: '#EB445A' },
    { atendente: 'Carlos', guiche: 2, senha: 'SE 002', inicio: '09:24', fim: '09:45', corSenha: '#1464C8' },
    { atendente: 'Juliana', guiche: 3, senha: 'SG 003', inicio: '09:28', fim: '09:50', corSenha: '#2DD36F' },
    { atendente: 'Ana', guiche: 1, senha: 'SP 004', inicio: '09:32', fim: '09:55', corSenha: '#EB445A' },
    { atendente: 'Carlos', guiche: 2, senha: 'SE 005', inicio: '09:36', fim: '10:00', corSenha: '#1464C8' },
  ];

  constructor() {}

  ngOnInit() {}
}