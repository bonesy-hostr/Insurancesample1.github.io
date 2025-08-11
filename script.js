document.addEventListener('DOMContentLoaded', () => {
    const insuranceApplicationForm = document.getElementById('insuranceApplicationForm');
    const applyingForPlanNameSpan = document.getElementById('applying-for-plan-name');
    const selectedPlanNameInput = document.getElementById('selectedPlanName');

    if (applyingForPlanNameSpan) {
        const urlParams = new URLSearchParams(window.location.search);
        const planNameFromUrl = urlParams.get('plan');

        if (planNameFromUrl) {
            const decodedPlanName = planNameFromUrl.replace(/\+/g, ' ');
            applyingForPlanNameSpan.textContent = decodedPlanName;
            if(selectedPlanNameInput) selectedPlanNameInput.value = decodedPlanName;
            sessionStorage.setItem('selectedPlanForApplication', decodedPlanName);
        } else {
            applyingForPlanNameSpan.textContent = "Not Specified";
        }
    }

    if (insuranceApplicationForm) {
        insuranceApplicationForm.addEventListener('submit', function(event) {
            event.preventDefault();

            let isValid = true;
            this.querySelectorAll('[required]').forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    console.error(`Field ${input.name || input.id} is required.`);
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = '#ccc';
                }
            });

            if (!isValid) {
                console.error('Please fill in all required fields.');
                return;
            }

            const formData = {
                selectedPlan: selectedPlanNameInput ? selectedPlanNameInput.value : sessionStorage.getItem('selectedPlanForApplication') || "Not Specified",
                fullName: document.getElementById('fullName').value,
                dateOfBirth: document.getElementById('dateOfBirth').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                streetAddress: document.getElementById('streetAddress').value,
                city: document.getElementById('city').value,
                state: document.getElementById('state').value,
                postcode: document.getElementById('postcode').value,
                smokingHistory: document.getElementById('smokingHistory').value,
                healthIssues: document.getElementById('healthIssues').value
            };

            sessionStorage.setItem('applicationFormData', JSON.stringify(formData));
            window.location.href = 'checkout-confirmation.html';
        });
    }

    const applicationDataReviewDiv = document.getElementById('applicationDataReview');
    const reviewingPlanNameSpan = document.getElementById('reviewingPlanName');
    const submitFinalApplicationButton = document.getElementById('submitFinalApplicationButton');
    const confirmDetailsCheckbox = document.getElementById('confirmDetailsCheckbox');

    if (applicationDataReviewDiv) {
        const storedDataString = sessionStorage.getItem('applicationFormData');
        const storedPlanName = sessionStorage.getItem('selectedPlanForApplication');

        if (reviewingPlanNameSpan && storedPlanName) {
            reviewingPlanNameSpan.textContent = storedPlanName;
        }

        if (storedDataString) {
            const formData = JSON.parse(storedDataString);
            let reviewHtml = '<ul>';
            reviewHtml += `<li><strong>Applying for Plan:</strong> ${formData.selectedPlan}</li>`;
            reviewHtml += `<li><strong>Full Name:</strong> ${formData.fullName}</li>`;
            reviewHtml += `<li><strong>Date of Birth:</strong> ${formData.dateOfBirth}</li>`;
            reviewHtml += `<li><strong>Email:</strong> ${formData.email}</li>`;
            reviewHtml += `<li><strong>Phone:</strong> ${formData.phone}</li>`;
            reviewHtml += `<li><strong>Address:</strong> ${formData.streetAddress}, ${formData.city}, ${formData.state} ${formData.postcode}</li>`;
            reviewHtml += `<li><strong>Smoking History:</strong> ${formData.smokingHistory}</li>`;
            reviewHtml += `<li><strong>Health Issues:</strong> ${formData.healthIssues}</li>`;
            reviewHtml += '</ul>';
            applicationDataReviewDiv.innerHTML = reviewHtml;
        } else {
            applicationDataReviewDiv.innerHTML = '<p>No application data found. Please start your application again.</p>';
            if (submitFinalApplicationButton) submitFinalApplicationButton.disabled = true;
        }

        if (submitFinalApplicationButton) {
            submitFinalApplicationButton.addEventListener('click', () => {
                if (!confirmDetailsCheckbox || !confirmDetailsCheckbox.checked) {
                    console.error('You must confirm that the details are correct and agree to the terms before submitting.');
                    return;
                }
                console.log('Application Submitted Successfully! (DEMO ONLY)\nClearPath Health Cover will contact you regarding your application.\nThank you!');

                sessionStorage.removeItem('applicationFormData');
                sessionStorage.removeItem('selectedPlanForApplication');

                window.location.href = 'index.html';
            });
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const customQuoteRequestForm = document.getElementById('customQuoteRequestForm');

    if (customQuoteRequestForm) {
        customQuoteRequestForm.addEventListener('submit', function(event) {
            event.preventDefault();

            let isValid = true;
            this.querySelectorAll('[required]').forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    console.error(`Field ${input.name || input.id} is required for custom quote.`);
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = '#ccc';
                }
            });

            if (!isValid) {
                console.error('Please fill in all required fields for your custom quote request.');
                return;
            }

            const quoteFormData = {
                fullName: document.getElementById('quoteFullName').value,
                email: document.getElementById('quoteEmail').value,
                phone: document.getElementById('quotePhone').value,
                dateOfBirth: document.getElementById('quoteDateOfBirth').value,
                smokingHistory: document.getElementById('quoteSmokingHistory').value,
                healthConcerns: document.getElementById('quoteHealthConcerns').value,
                specificNeeds: document.getElementById('quoteSpecificNeeds').value,
                budget: document.getElementById('quoteBudget').value
            };

            console.log("Custom Quote Request Data:", quoteFormData);
            sessionStorage.setItem('lastCustomQuoteRequest', JSON.stringify(quoteFormData));

            console.log('Thank you for your custom quote request!\n\nA ClearPath Health Cover representative will review your information and contact you shortly to discuss your personalized options.');

            customQuoteRequestForm.reset();
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const liveChatWidget = document.getElementById('liveChatWidget');
    const closeChatButton = document.getElementById('closeChatButton');
    const chatMessagesContainer = document.getElementById('chatMessages');
    const chatInputField = document.getElementById('chatInput');
    const sendChatMessageButton = document.getElementById('sendChatButton');
    const startLiveChatButtonOnContactPage = document.querySelector('.live-chat-button');
    const floatingChatIconButton = document.getElementById('floatingChatIconButton');

    let chatHistory = [];
    let chatState = 'idle';

    const insurancePlans = {
        "Basic Health Shield": {
            premium: "$75 per month",
            features: [
                "Coverage for specific smoking-related conditions",
                "Access to a network of specialists focused on respiratory and related health",
                "Hospitalization benefits for covered conditions",
                "Significantly lower monthly premiums compared to standard market rates",
                "Support services for health management"
            ]
        },
        "Comprehensive Care Plus": {
            premium: "$100 per month",
            features: [
                "All benefits of the Basic Health Shield plan",
                "Enhanced coverage for chronic condition management programs",
                "Comprehensive prescription drug benefits for approved medications",
                "Access to rehabilitation services and therapies",
                "Expanded outpatient care options and specialist consultations",
                "Preventative screening benefits"
            ]
        },
        "Family Wellness Plan": {
            premium: "$120 per month",
            features: [
                "Comprehensive individual coverage for the primary insured (similar to Comprehensive Care Plus)",
                "Affordable options to include family members (spouse, children)",
                "Preventative care benefits for all covered family members",
                "Access to support for smoking cessation programs for the family",
                "Coverage for health checks related to passive smoke exposure for dependents",
                "Family counseling options related to health impacts of smoking"
            ]
        }
    };


    function showChatWidget() {
        if (liveChatWidget) liveChatWidget.style.display = 'flex';
        if (floatingChatIconButton) floatingChatIconButton.style.display = 'none';
        if (chatInputField && chatState !== 'escalated') {
            chatInputField.disabled = true;
            sendChatMessageButton.disabled = true;
        }
    }

    function hideChatWidget() {
        if (liveChatWidget) liveChatWidget.style.display = 'none';
        if (sessionStorage.getItem('chatWidgetActive') !== 'true' && floatingChatIconButton) {
            floatingChatIconButton.style.display = 'flex';
        } else if (!sessionStorage.getItem('chatWidgetActive') && floatingChatIconButton) {
            floatingChatIconButton.style.display = 'flex';
        }
    }

    function saveSessionState() {
        sessionStorage.setItem('chatMessagesHistory', JSON.stringify(chatHistory));
        sessionStorage.setItem('chatBotState', chatState);
        sessionStorage.setItem('chatWidgetActive', liveChatWidget && liveChatWidget.style.display === 'flex' ? 'true' : 'false');
    }

    function loadSessionState() {
        const storedHistory = sessionStorage.getItem('chatMessagesHistory');
        if (storedHistory) {
            chatHistory = JSON.parse(storedHistory);
        } else {
            chatHistory = [];
        }
        chatState = sessionStorage.getItem('chatBotState') || 'idle';
    }

    function appendMessageToDOM(message, isHtmlContent = false) {
        if (!chatMessagesContainer) return;
        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-message', `${message.senderType}-message`);
        const messageBubble = document.createElement('div');
        messageBubble.classList.add('message-bubble');

        if (isHtmlContent) {
            messageBubble.innerHTML = message.text;
        } else {
            messageBubble.textContent = message.text;
        }

        messageElement.appendChild(messageBubble);
        chatMessagesContainer.appendChild(messageElement);
        chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    }

    function renderFullChatHistoryToDOM() {
        if (!chatMessagesContainer) return;
        chatMessagesContainer.innerHTML = '';
        chatHistory.forEach(message => {
            appendMessageToDOM(message, message.isHtml);
        });
    }

    function addNewMessage(text, senderType, isHtml = false) {
        const message = { text, senderType, timestamp: new Date().toISOString(), isHtml };

        if (!isHtml || senderType === 'user') {
            chatHistory.push(message);
        }

        appendMessageToDOM(message, isHtml);
        saveSessionState();
    }

    function recordUserSelectionInHistory(optionText) {
        const textForHistory = `Selected: ${optionText}`;
        const message = { text: textForHistory, senderType: 'user', timestamp: new Date().toISOString(), isHtml: false };
        chatHistory.push(message);
        appendMessageToDOM(message, false);
        saveSessionState();
    }

    function displayChatOptions() {
        const options = [
            "Insurance Coverage",
            "General Inquiry",
            "Cancellation Request",
            "Something Else"
        ];
        let optionsHtml = '<p style="margin-bottom: 8px; font-size: 0.95rem;">Please select an option:</p><div class="chat-options-container">';
        options.forEach(option => {
            optionsHtml += `<button class="chat-option-button" data-option="${option}">${option}</button>`;
        });
        optionsHtml += '</div>';

        addNewMessage(optionsHtml, 'agent', true);

        document.querySelectorAll('.chat-option-button').forEach(button => {
            button.removeEventListener('click', handleChatOptionClick);
            button.addEventListener('click', handleChatOptionClick);
        });
        chatState = 'awaitingOption';
        saveSessionState();
        if (chatInputField) chatInputField.disabled = true;
        if (sendChatMessageButton) sendChatMessageButton.disabled = true;
    }

    function displayInsurancePackageOptions() {
        const options = [
            "Basic Health Shield",
            "Comprehensive Care Plus",
            "Family Wellness Plan"
        ];
        let optionsHtml = '<p style="margin-bottom: 8px; font-size: 0.95rem;">Which plan are you interested in?</p><div class="chat-options-container">';
        options.forEach(option => {
            optionsHtml += `<button class="chat-option-button" data-option="${option}">${option}</button>`;
        });
        optionsHtml += '</div>';

        addNewMessage(optionsHtml, 'agent', true);

        document.querySelectorAll('.chat-option-button').forEach(button => {
            button.removeEventListener('click', handleInsurancePackageOptionClick);
            button.addEventListener('click', handleInsurancePackageOptionClick);
        });
        chatState = 'awaitingInsuranceOption';
        saveSessionState();
        if (chatInputField) chatInputField.disabled = true;
        if (sendChatMessageButton) sendChatMessageButton.disabled = true;
    }

    function displayInsurancePackageDetails(planName) {
        const plan = insurancePlans[planName];
        if (plan) {
            let detailsHtml = `<h4>${planName}</h4>`;
            detailsHtml += `<p><strong>Premium:</strong> ${plan.premium}</p>`;
            detailsHtml += `<p><strong>Key Features:</strong></p><ul>`;
            plan.features.forEach(feature => {
                detailsHtml += `<li>${feature}</li>`;
            });
            detailsHtml += `</ul>`;
            detailsHtml += `<p>For more details, please visit our <a href="${planName.toLowerCase().replace(/\s/g, '-')}.html" target="_blank">Insurance Packages page</a>.</p>`;
            addNewMessage(detailsHtml, 'agent', true);
        } else {
            addNewMessage("I'm sorry, I don't have details for that plan.", 'agent');
        }
        displayResolutionOptions();
    }

    function displayResolutionOptions() {
        const options = [
            "Resolved",
            "Talk to an Agent"
        ];
        let optionsHtml = '<p style="margin-bottom: 8px; font-size: 0.95rem;">Is your query resolved, or would you like to speak to an agent?</p><div class="chat-options-container">';
        options.forEach(option => {
            optionsHtml += `<button class="chat-option-button" data-option="${option}">${option}</button>`;
        });
        optionsHtml += '</div>';

        addNewMessage(optionsHtml, 'agent', true);

        document.querySelectorAll('.chat-option-button').forEach(button => {
            button.removeEventListener('click', handleResolutionOptionClick);
            button.addEventListener('click', handleResolutionOptionClick);
        });
        chatState = 'awaitingResolution';
        saveSessionState();
        if (chatInputField) chatInputField.disabled = true;
        if (sendChatMessageButton) sendChatMessageButton.disabled = true;
    }

    function handleChatOptionClick(event) {
        const selectedOption = event.target.dataset.option;

        recordUserSelectionInHistory(selectedOption);

        document.querySelectorAll('.chat-option-button').forEach(button => {
            button.disabled = true;
        });

        switch (selectedOption) {
            case "Insurance Coverage":
                displayInsurancePackageOptions();
                break;
            case "General Inquiry":
                addNewMessage("Thanks for reaching out! I'm here to help with your general questions. Please tell me a bit more about what you're looking for.", 'agent');
                chatState = 'escalated';
                saveSessionState();
                if (chatInputField) chatInputField.disabled = false;
                if (sendChatMessageButton) sendChatMessageButton.disabled = false;
                if (chatInputField) chatInputField.focus();
                break;
            case "Cancellation Request":
                addNewMessage("For cancellation requests, please provide your policy number and reason for cancellation. An agent will review your request. Please provide more details about your issue.", 'agent');
                chatState = 'escalated';
                saveSessionState();
                if (chatInputField) chatInputField.disabled = false;
                if (sendChatMessageButton) sendChatMessageButton.disabled = false;
                if (chatInputField) chatInputField.focus();
                break;
            case "Something Else":
                addNewMessage("Please describe your request, and an agent will assist you as soon as possible. Please provide more details about your issue.", 'agent');
                chatState = 'escalated';
                saveSessionState();
                if (chatInputField) chatInputField.disabled = false;
                if (sendChatMessageButton) sendChatMessageButton.disabled = false;
                if (chatInputField) chatInputField.focus();
                break;
            default:
                addNewMessage("I'm sorry, I didn't understand that option. Please select from the available choices.", 'agent');
                displayChatOptions();
                break;
        }
    }

    function handleInsurancePackageOptionClick(event) {
        const selectedPackage = event.target.dataset.option;

        recordUserSelectionInHistory(selectedPackage);

        document.querySelectorAll('.chat-option-button').forEach(button => {
            button.disabled = true;
        });

        displayInsurancePackageDetails(selectedPackage);
    }

    function handleResolutionOptionClick(event) {
        const selectedResolution = event.target.dataset.option;

        recordUserSelectionInHistory(selectedResolution);

        document.querySelectorAll('.chat-option-button').forEach(button => {
            button.disabled = true;
        });

        if (selectedResolution === "Resolved") {
            addNewMessage("Great! I'm glad I could help. If you have any more questions, feel free to open the chat again.", 'agent');
            closeChatSessionLogic();
            chatState = 'idle';
            chatHistory = [];
            saveSessionState();
            if (chatInputField) chatInputField.disabled = true;
            if (sendChatMessageButton) sendChatMessageButton.disabled = true;
        } else if (selectedResolution === "Talk to an Agent") {
            addNewMessage("Connecting you to an agent now. Please provide more details about your issue.", 'agent');
            chatState = 'escalated';
            saveSessionState();
            if (chatInputField) chatInputField.disabled = false;
            if (sendChatMessageButton) sendChatMessageButton.disabled = false;
            if (chatInputField) chatInputField.focus();
        }
    }

    function startNewChatSessionLogic() {
        sessionStorage.setItem('chatWidgetActive', 'true');
        chatHistory = [];
        chatState = 'idle';
        if (chatMessagesContainer) chatMessagesContainer.innerHTML = '';

        showChatWidget();
        addNewMessage("Robot has joined the chat.", 'agent');
        displayChatOptions();
        if (chatInputField) chatInputField.focus();
    }

    function closeChatSessionLogic() {
        sessionStorage.setItem('chatWidgetActive', 'false');
        hideChatWidget();
    }

    function handleUserMessageSendLogic() {
        if (!chatInputField) return;
        const messageText = chatInputField.value.trim();
        if (messageText) {
            addNewMessage(messageText, 'user');
            if (chatInputField) chatInputField.value = '';

            if (chatState === 'escalated') {
                addNewMessage("Your message has been received. An agent will be in touch soon to assist you.", 'agent');
                return;
            } else if (chatState === 'awaitingResolution') {
                addNewMessage("Please select either 'Resolved' or 'Talk to an Agent' to continue.", 'agent');
                displayResolutionOptions();
            } else if (chatState === 'awaitingOption' || chatState === 'awaitingInsuranceOption') {
                addNewMessage("Your message has been received. An agent will be in touch soon to assist you.", 'agent');
            } else {
                addNewMessage("Your message has been received. An agent will be in touch soon to assist you.", 'agent');
                if (chatState === 'idle' || chatState === 'awaitingProblem') {
                    displayChatOptions();
                }
            }
        }
    }

    loadSessionState();

    if (sessionStorage.getItem('chatWidgetActive') === 'true') {
        showChatWidget();
        renderFullChatHistoryToDOM();

        if (chatState === 'awaitingOption') {
            displayChatOptions();
        } else if (chatState === 'awaitingInsuranceOption') {
            displayInsurancePackageOptions();
        } else if (chatState === 'awaitingResolution') {
            displayResolutionOptions();
        } else if (chatState === 'awaitingProblem' || chatState === 'escalated') {
            if (chatInputField) {
                chatInputField.disabled = false;
                sendChatMessageButton.disabled = false;
                chatInputField.focus();
            }
        } else if (chatHistory.length === 0 && chatState === 'idle') {
            addNewMessage("Robot has joined the chat.", 'agent', false);
            displayChatOptions();
        }

    } else {
        hideChatWidget();
    }

    if (startLiveChatButtonOnContactPage) {
        startLiveChatButtonOnContactPage.addEventListener('click', (event) => {
            event.preventDefault();
            startNewChatSessionLogic();
        });
    }

    if (floatingChatIconButton) {
        floatingChatIconButton.addEventListener('click', () => {
            startNewChatSessionLogic();
        });
    }

    if (closeChatButton) {
        closeChatButton.addEventListener('click', () => {
            closeChatSessionLogic();
        });
    }

    if (sendChatMessageButton) {
        sendChatMessageButton.addEventListener('click', () => {
            handleUserMessageSendLogic();
        });
    }

    if (chatInputField) {
        chatInputField.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                handleUserMessageSendLogic();
            }
        });
    }
        function setActiveNavLink() {
        const currentPath = window.location.pathname.split('/').pop(); 
        const navLinks = document.querySelectorAll('nav ul li a');

        navLinks.forEach(link => {
            link.classList.remove('active'); 
            const linkPath = link.href.split('/').pop(); 
            if (linkPath === currentPath) {
                link.classList.add('active'); 
            }
        });
    }
    setActiveNavLink();
});