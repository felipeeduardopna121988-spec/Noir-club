
document.addEventListener("DOMContentLoaded", () => {

    // Elementos do formulário
    const bookingForm = document.querySelector("#bookingForm");
    const dateInput = document.querySelector("#date");


    // Elementos dos serviços
    const serviceSelect = document.querySelector("#service");
    const serviceButtons = document.querySelectorAll(".service-button");

    const services = {
        corte: "Corte masculino",
        barba: "Barba",
        completo: "Corte + Barba"

    };

    // Verifica se os elementos existem
    if (!bookingForm || !dateInput || !serviceSelect) {
        console.error("Erro: elementos do agendamento não encontrados.");
        return;



        // Eventos dos botões de serviços
        serviceButtons.forEach((button) => {

            button.addEventListener("click", () => {

                const selectedService = button.dataset.service;

                serviceSelect.value = services[selectedService];

            });

        });


        console.error("Erro: formulário de agendamento não encontrado.");
        return;
    }

    // Define a data mínima como hoje
    const today = new Date();

    const localDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    dateInput.min = localDate;

    // Evento de envio do formulário
    bookingForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.querySelector("#clientName").value.trim();
        const service = document.querySelector("#service").value;
        const barber = document.querySelector("#barber").value;
        const date = dateInput.value;
        const time = document.querySelector("#time").value;

        // Validação dos campos
        if (!name || !service || !barber || !date || !time) {
            alert("Preencha todos os campos.");
            return;
        }

        // Formatação da data
        const formattedDate = date.split("-").reverse().join("/");

        // Mensagem do WhatsApp
        const message = `
Olá! Gostaria de solicitar um agendamento na NOIR CLUB.

Nome: ${name}
Serviço: ${service}
Profissional: ${barber}
Data: ${formattedDate}
Horário: ${time}

Aguardo a confirmação. Obrigado!
        `;

        // Número demonstrativo: substitua pelo número real
        const whatsapp = "5516991401765";

        const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

        // Abre o WhatsApp
        window.open(url, "_blank");

    });

    console.log("NOIR BOOKING iniciado com sucesso!");



});
