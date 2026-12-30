// ========================================
// SKINBE - JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


    // ========================================
    // 1. FILTRO DOS PRODUTOS (home e página Produtos)
    // ========================================

    const filters = document.querySelectorAll(".catalog-filters .filter, .product-filters .filter");
    const products = document.querySelectorAll(".catalog-card, .product-card");
    const catalogCount = document.getElementById("catalogCount");

    function updateCount(total) {
        if (!catalogCount) return;
        catalogCount.textContent =
            total === 1 ? "1 produto encontrado" : total + " produtos encontrados";
    }

    if (filters.length > 0 && products.length > 0) {

        updateCount(products.length);

        filters.forEach(function (filter) {

            filter.addEventListener("click", function () {

                filters.forEach(function (button) {
                    button.classList.remove("active");
                    button.setAttribute("aria-pressed", "false");
                });

                filter.classList.add("active");
                filter.setAttribute("aria-pressed", "true");

                const selected = filter.getAttribute("data-filter");
                let visible = 0;

                products.forEach(function (product) {

                    const show =
                        selected === "todos" ||
                        product.getAttribute("data-category") === selected;

                    product.hidden = !show;

                    if (show) visible++;

                });

                updateCount(visible);

            });

        });

    }


    // ========================================
    // 2. VER DETALHES (jQuery)
    // ========================================

    $(".catalog-grid").on("click", ".product-button", function () {

        const button = $(this);
        const details = button.siblings(".product-details");
        const isOpen = button.attr("aria-expanded") === "true";

        details.stop(true, true).slideToggle(250);

        button
            .attr("aria-expanded", String(!isOpen))
            .text(isOpen ? "Ver detalhes" : "Ocultar detalhes");

    });


    // ========================================
    // 3. BOTÃO VOLTAR AO TOPO (jQuery)
    // ========================================

    const backToTop = $("#backToTop");

    $(window).on("scroll", function () {
        backToTop.toggleClass("show", $(this).scrollTop() > 400);
    });

    backToTop.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 400);
    });


    // ========================================
    // 4. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
    // ========================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        // Cada regra retorna true (válido) ou o texto do erro
        const rules = {
            nome: function (v) {
                return v.length >= 3 || "Informe seu nome (mínimo 3 letras).";
            },
            email: function (v) {
                if (v === "") return "Informe seu e-mail.";
                return emailRegex.test(v) || "Digite um e-mail válido, como nome@email.com.";
            },
            assunto: function (v) {
                return v !== "" || "Selecione um assunto.";
            },
            mensagem: function (v) {
                return v.length >= 10 || "Escreva uma mensagem com pelo menos 10 caracteres.";
            }
        };

        const formMessage = document.getElementById("formMessage");
        const fields = contactForm.querySelectorAll("input, select, textarea");

        function validateField(field) {

            const result = rules[field.name](field.value.trim());
            const valid = result === true;
            const errorBox = document.getElementById(field.id + "Erro");

            field.classList.toggle("invalid", !valid);
            field.setAttribute("aria-invalid", String(!valid));

            if (errorBox) errorBox.textContent = valid ? "" : result;

            return valid;
        }

        function setMessage(text, type) {
            formMessage.textContent = text;
            formMessage.className = "form-message " + type;
        }

        // Valida ao sair do campo e corrige em tempo real depois do erro
        fields.forEach(function (field) {
            field.addEventListener("blur", function () { validateField(field); });
            field.addEventListener("input", function () {
                if (field.classList.contains("invalid")) validateField(field);
            });
        });

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            let firstInvalid = null;

            fields.forEach(function (field) {
                if (!validateField(field) && !firstInvalid) firstInvalid = field;
            });

            if (firstInvalid) {
                setMessage("Corrija os campos destacados e tente novamente.", "error");
                firstInvalid.focus();
                return;
            }

            setMessage("Mensagem enviada com sucesso! 💗", "success");
            contactForm.reset();

        });

    }


    // ========================================
    // 5. NEWSLETTER (rodapé)
    // ========================================

    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const input = document.getElementById("newsletterEmail");
            const msg = document.getElementById("newsletterMsg");
            const valid = emailRegex.test(input.value.trim());

            msg.textContent = valid
                ? "Obrigada! Você receberá nossas novidades."
                : "Digite um e-mail válido.";

            if (valid) newsletterForm.reset();

        });

    }


    // ========================================
    // 6. ANIMAÇÕES (AOS - biblioteca externa)
    // ========================================

    if (typeof AOS !== "undefined") {
        AOS.init({
            once: true,
            duration: 800
        });
    }

});
