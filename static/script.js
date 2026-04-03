document.addEventListener('DOMContentLoaded', () => {
    // ---- Registration Form Logic ----
    const form = document.getElementById('registrationForm');
    const feedback = document.getElementById('formFeedback');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const type = document.getElementById('type').value;
        const message = document.getElementById('message').value;
        const btn = form.querySelector('.submit-btn');

        // Basic visual loading state
        btn.textContent = "Submitting...";
        btn.disabled = true;

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, type, message })
            });

            const result = await response.json();

            if (result.success) {
                feedback.className = 'feedback success';
                feedback.textContent = result.message;
                form.reset();
            } else {
                feedback.className = 'feedback error';
                feedback.textContent = result.error || 'Something went wrong';
            }
        } catch (err) {
            feedback.className = 'feedback error';
            feedback.textContent = 'Server error. Please try again later.';
        } finally {
            btn.textContent = "Submit Request";
            btn.disabled = false;
            
            // hide feedback after 5 seconds
            setTimeout(() => {
                feedback.className = 'feedback';
            }, 5000);
        }
    });

    // ---- Chatbot UI Logic ----
    const chatToggle = document.getElementById('chatToggle');
    const chatBox = document.getElementById('chatBox');
    const chatClose = document.getElementById('chatClose');
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');

    // Toggle logic
    chatToggle.addEventListener('click', () => {
        chatBox.classList.remove('hidden');
    });

    chatClose.addEventListener('click', () => {
        chatBox.classList.add('hidden');
    });

    // Handle send message
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userText = chatInput.value.trim();
        if (!userText) return;

        // Append user message
        appendMessage(userText, 'user-message');
        chatInput.value = '';

        // Add a temporary typing indicator (optional polish)
        const typingId = appendMessage("...", 'bot-message');

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userText })
            });
            const result = await response.json();

            // Replace typing indicator with real message
            const typingElem = document.getElementById(typingId);
            if(typingElem) {
                typingElem.textContent = result.reply;
            } else {
                appendMessage(result.reply, 'bot-message');
            }
        } catch(err) {
            const typingElem = document.getElementById(typingId);
            if(typingElem) {
                typingElem.textContent = "Sorry, I am offline right now.";
            }
        }
    });

    // Helper function to render newly added messages
    function appendMessage(text, className) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${className}`;
        msgDiv.textContent = text;
        
        // Generate a random ID just in case we need to target it (like typing indicator)
        const id = 'msg-' + Math.random().toString(36).substr(2, 9);
        msgDiv.id = id;

        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return id;
    }
});
