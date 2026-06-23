const { createApp } = Vue;

createApp({
    data() {
        return {
            contador: 0,
            menuAberto: false,
            form: {
                nome: '',
                turma: ''
            },
            // Avisos Ativos
            inscritos: [
                { nome: 'Início das Aulas do Segundo Trimestre', turma: 'Geral' },
                { nome: 'Entrega de Boletins e Reunião Pedagógica', turma: '6º ao 9º Ano' }
            ],
            // NOVA LISTA: Controla os itens arquivados
            arquivados: [
                { nome: 'Recesso Escolar de Carnaval', turma: 'Geral' }
            ]
        };
    },
    methods: {
        adicionarInscrito() {
            if (!this.form.nome || !this.form.turma) return;
            
            this.inscritos.push({ 
                nome: this.form.nome, 
                turma: this.form.turma 
            });
            
            this.form.nome = '';
            this.form.turma = '';
        },
        // Remove da lista de ativos e envia para a lista de arquivados
        arquivarAviso(idx) {
            const avisoArquivado = this.inscritos.splice(idx, 1)[0];
            this.arquivados.push(avisoArquivado);
        },
        // Remove da lista de arquivados e traz de volta para os ativos
        desarquivarAviso(idx) {
            const avisoRecuperado = this.arquivados.splice(idx, 1)[0];
            this.inscritos.push(avisoRecuperado);
        },
        // Exclui permanentemente da aplicação
        excluirDefinitivo(idx) {
            this.arquivados.splice(idx, 1);
        }
    }
}).mount('#app');