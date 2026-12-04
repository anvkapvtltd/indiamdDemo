/* Shared behaviour for the IndiaMD service pages (Robotic TKR, Liver/Kidney Transplant, Robotic Prostate). */
(function () {
    // ---------- Consultation form ----------
    const quoteForm = document.getElementById('hero-quote-form');
    if (quoteForm) {
        const countryCodeInput = quoteForm.elements.country_code;
        const countryCodeDisplay = document.getElementById('country-code-display');
        const countryField = document.getElementById('patient-country');
        const submitButton = document.getElementById('quote-submit-button');
        const successBanner = document.getElementById('quote-success-banner');
        const errorBanner = document.getElementById('quote-error-banner');
        const autoresponseField = document.getElementById('quote-autoresponse');
        const responseFrame = document.getElementById('formsubmit-response-frame');
        const treatment = quoteForm.dataset.treatment || 'your treatment';
        let submissionPending = false;

        const countryCodes = {
            Kenya: '+254', Iraq: '+964', Nigeria: '+234', Oman: '+968', Uzbekistan: '+998'
        };

        function updateCountryCallingCode() {
            const countryCode = countryCodes[countryField.value];
            countryCodeDisplay.value = countryCode;
            countryCodeInput.value = countryCode;
        }

        responseFrame.addEventListener('load', () => {
            if (!submissionPending) return;
            submissionPending = false;
            successBanner.classList.remove('hidden');
            quoteForm.reset();
            updateCountryCallingCode();
            submitButton.disabled = false;
            submitButton.removeAttribute('aria-busy');
            quoteForm.removeAttribute('aria-busy');
        });

        // Medical document upload
        const documentInput = document.getElementById('patient-document');
        const documentDropzone = document.getElementById('document-dropzone');
        const documentPrompt = document.getElementById('document-prompt');
        const documentSelected = document.getElementById('document-selected');
        const documentName = document.getElementById('document-name');
        const documentSize = document.getElementById('document-size');
        const documentRemove = document.getElementById('document-remove');
        const documentError = document.getElementById('document-error');
        const MAX_DOCUMENT_BYTES = 5 * 1024 * 1024;

        function formatBytes(bytes) {
            if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
            return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
        }

        function renderDocument() {
            const file = documentInput.files && documentInput.files[0];
            documentError.classList.add('hidden');
            if (file && file.size > MAX_DOCUMENT_BYTES) {
                documentInput.value = '';
                documentError.classList.remove('hidden');
            }
            const current = documentInput.files && documentInput.files[0];
            documentPrompt.classList.toggle('hidden', !!current);
            documentSelected.classList.toggle('hidden', !current);
            documentRemove.classList.toggle('hidden', !current);
            documentDropzone.classList.toggle('border-secondary-container', !!current);
            documentDropzone.classList.toggle('border-outline-variant', !current);
            documentName.textContent = current ? current.name : '';
            documentSize.textContent = current ? formatBytes(current.size) : '';
        }

        documentInput.addEventListener('change', renderDocument);
        ['dragenter', 'dragover'].forEach((type) => documentInput.addEventListener(type, () => {
            documentDropzone.classList.add('bg-surface-container-high');
        }));
        ['dragleave', 'drop'].forEach((type) => documentInput.addEventListener(type, () => {
            documentDropzone.classList.remove('bg-surface-container-high');
        }));
        documentRemove.addEventListener('click', (e) => {
            e.preventDefault();
            documentInput.value = '';
            renderDocument();
        });
        quoteForm.addEventListener('reset', () => setTimeout(renderDocument, 0));

        countryField.addEventListener('change', updateCountryCallingCode);
        updateCountryCallingCode();

        quoteForm.addEventListener('submit', () => {
            successBanner.classList.add('hidden');
            errorBanner.classList.add('hidden');

            const patientName = quoteForm.elements.name.value.trim();
            autoresponseField.value = [
                `Dear ${patientName},`,
                '',
                'Thank you for reaching out to IndiaMD.',
                '',
                `We have successfully received your ${treatment} enquiry submitted through our website. Our team will review your requirements and get in touch with you shortly to guide you through the next steps of your healthcare journey in India.`,
                '',
                'You can also connect with our team directly on WhatsApp for any questions or updates.',
                '',
                'WhatsApp/Call -> +91 8800 028 648',
                '',
                'We look forward to assisting you.',
                '',
                'Warm regards,',
                'Team IndiaMD'
            ].join('\n');

            submissionPending = true;
            submitButton.disabled = true;
            submitButton.setAttribute('aria-busy', 'true');
            quoteForm.setAttribute('aria-busy', 'true');
        });
    }

    // ---------- Mobile navigation ----------
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');

    function closeMobileMenu() {
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            if (menuIcon) menuIcon.textContent = 'menu';
        }
    }

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const opening = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden', !opening);
            if (menuIcon) menuIcon.textContent = opening ? 'close' : 'menu';
        });
    }

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1280) closeMobileMenu();
    });

    document.addEventListener('click', (e) => {
        const header = document.querySelector('header');
        if (header && !header.contains(e.target)) closeMobileMenu();
    });

    // ---------- Smooth scroll for in-page links ----------
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElem = document.querySelector(targetId);
            if (!targetElem) return;

            e.preventDefault();
            closeMobileMenu();
            const offsetPosition = targetElem.getBoundingClientRect().top + window.pageYOffset - 100;
            window.scrollTo({ top: Math.max(0, offsetPosition), behavior: 'smooth' });

            if (targetId === '#free-medical-opinion') {
                const quoteCard = document.getElementById('quote-form-card') || targetElem;
                quoteCard.classList.remove('pulse-highlight');
                void quoteCard.offsetWidth;
                quoteCard.classList.add('pulse-highlight');
                const firstInput = quoteCard.querySelector('input:not([type="hidden"]):not(.hidden)');
                if (firstInput) setTimeout(() => firstInput.focus(), 650);
            }
            history.pushState(null, null, targetId);
        });
    });
})();
