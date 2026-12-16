// ===== FORMULÁRIO DE CONTATO =====
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('.form-submit');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'form-message';
        
        // Desabilitar botão durante envio
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        try {
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                messageDiv.classList.add('success');
                messageDiv.textContent = '✅ Mensagem enviada com sucesso! Entraremos em contato em breve.';
                form.reset();
            } else {
                throw new Error('Erro no envio');
            }
        } catch (error) {
            messageDiv.classList.add('error');
            messageDiv.textContent = '❌ Erro ao enviar mensagem. Tente novamente ou entre em contato pelo WhatsApp.';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Mensagem';
            
            // Inserir mensagem após o botão
            const existingMsg = form.querySelector('.form-message');
            if (existingMsg) existingMsg.remove();
            form.appendChild(messageDiv);
            
            // Remover mensagem após 5 segundos
            setTimeout(() => messageDiv.remove(), 5000);
        }
    });
});
