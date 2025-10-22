// Apenas para impedir o envio real do formulário
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Obrigado pelo contacto.');
});
