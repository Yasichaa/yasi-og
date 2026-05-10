// App State
const state = {
    user: null,
    currentQuestionIndex: 0,
    answers: [],
    questions: [
        {
            text: "To help tailor your experience, what is your gender?",
            options: [
                { text: "Female", value: "female" },
                { text: "Male", value: "male" },
                { text: "Other / Prefer not to say", value: "neutral" }
            ]
        },
        {
            text: "What color do your veins appear on your wrist?",
            options: [
                { text: "Distinctly Blue or Purple", value: "cool" },
                { text: "Olive or Greenish", value: "warm" },
                { text: "A mix of both or unclear", value: "neutral" }
            ]
        },
        {
            text: "Which jewelry brings out your natural glow?",
            options: [
                { text: "Polished Silver or Platinum", value: "cool" },
                { text: "Classic Yellow Gold", value: "warm" },
                { text: "I look radiant in both", value: "neutral" }
            ]
        },
        {
            text: "How does your skin react to the sun?",
            options: [
                { text: "Burns easily or turns pink", value: "cool" },
                { text: "Tans easily to a golden hue", value: "warm" },
                { text: "Tans first then burns, or varies", value: "neutral" }
            ]
        },
        {
            text: "What is your natural hair color?",
            options: [
                { text: "Ashy, Black, or Cool Blonde", value: "cool" },
                { text: "Golden, Auburn, or Warm Brown", value: "warm" },
                { text: "Neutral Brown or Salt & Pepper", value: "neutral" }
            ]
        },
        {
            text: "What is your natural eye color?",
            options: [
                { text: "Grey, Blue, or Cool Brown", value: "cool" },
                { text: "Amber, Hazel, or Golden Brown", value: "warm" },
                { text: "Deep Brown or Black", value: "neutral" }
            ]
        }
    ]
};

// Professional Palette Data
const palettes = {
    cool: {
        undertone: "Cool",
        season: "Summer/Winter",
        description: "Your skin has blue or pink undertones. You radiate in crisp, cool colors like emerald, royal blue, and magenta. Opt for silver-based jewelry and cool-toned makeup.",
        makeupCategories: {
            foundation: ["#F5E1D2", "#EDC9AF"],
            lipstick: ["#C71585", "#800020", "#FF1493"],
            eyeShadow: ["#C0C0C0", "#4B0082", "#708090"],
            blush: ["#DB7093", "#FFB6C1"]
        },
        jewelry: "Silver, Platinum, or White Gold",
        fashion: ["#0047AB", "#50C878", "#9B59B6", "#E74C3C", "#2C3E50"],
        outfits: [
            {
                title: "Evening Gala 💃",
                items: [
                    { label: "Dress", color: "#000080", desc: "Navy Blue Silk Gown" },
                    { label: "Jewelry", color: "#C0C0C0", desc: "Polished Silver Set" },
                    { label: "Heels", color: "#000000", desc: "Classic Black Stilettos" },
                    { label: "Clutch", color: "#C71585", desc: "Magenta Accent Bag" }
                ],
                why: "A show-stopping monochromatic cool palette. The navy dress provides a power base, while silver jewelry enhances your natural cool depth."
            },
            {
                title: "Professional Chic 💼",
                items: [
                    { label: "Blazer", color: "#2C3E50", desc: "Charcoal Grey Tailored" },
                    { label: "Blouse", color: "#FFFFFF", desc: "Crisp White Linen" },
                    { label: "Pants", color: "#0047AB", desc: "Cobalt Blue Slacks" },
                    { label: "Watch", color: "#778899", desc: "Steel Mesh Strap" }
                ],
                why: "Crisp whites and deep blues create a high-contrast look that makes cool skin tones appear sharp and authoritative."
            }
        ]
    },
    warm: {
        undertone: "Warm",
        season: "Spring/Autumn",
        description: "Your skin has golden or yellow undertones. Earthy, rich, and warm shades like terracotta, mustard, and olive make your complexion glow. Gold jewelry is your perfect match.",
        makeupCategories: {
            foundation: ["#D2B48C", "#F5DEB3"],
            lipstick: ["#D2691E", "#B8860B", "#800000"],
            eyeShadow: ["#8B4513", "#556B2F", "#DAA520"],
            blush: ["#E9967A", "#FF7F50"]
        },
        jewelry: "Gold, Bronze, or Copper",
        fashion: ["#E67E22", "#F1C40F", "#27AE60", "#D35400", "#3E2723"],
        outfits: [
            {
                title: "Garden Party 🌿",
                items: [
                    { label: "Dress", color: "#D35400", desc: "Rust Orange Midi" },
                    { label: "Necklace", color: "#FFD700", desc: "Gold Statement Piece" },
                    { label: "Heels", color: "#D2B48C", desc: "Nude Suede Heels" },
                    { label: "Extras", color: "#E67E22", desc: "Terracotta Clutch" }
                ],
                why: "A warm, monochromatic palette that mirrors the golden hues in your skin. Gold accessories add a subtle glow without overpowering."
            },
            {
                title: "Casual Autumn 🍂",
                items: [
                    { label: "Knitwear", color: "#F1C40F", desc: "Mustard Yellow Sweater" },
                    { label: "Bottoms", color: "#3E2723", desc: "Dark Chocolate Corduroy" },
                    { label: "Boots", color: "#8B4513", desc: "Saddle Brown Leather" },
                    { label: "Scarf", color: "#556B2F", desc: "Olive Green Silk" }
                ],
                why: "Earthy tones like mustard and olive create a harmonious, cozy look that complements your skin's golden undertone perfectly."
            }
        ]
    },
    neutral: {
        undertone: "Neutral",
        season: "Universal",
        description: "You have a balanced undertone, giving you the flexibility to wear almost any color. Muted tones and dusty shades often look particularly sophisticated on you.",
        makeupCategories: {
            foundation: ["#E5C29B", "#D7B594"],
            lipstick: ["#BC8F8F", "#E9967A", "#778899"],
            eyeShadow: ["#A9A9A9", "#7F8C8D", "#D3D3D3"],
            blush: ["#F08080", "#FFB6C1"]
        },
        jewelry: "Both Gold and Silver (Rose Gold is ideal)",
        fashion: ["#95A5A6", "#34495E", "#16A085", "#7F8C8D", "#BDC3C7"],
        outfits: [
            {
                title: "Evening Elegance ✨",
                items: [
                    { label: "Dress", color: "#BC8F8F", desc: "Dusty Rose Chiffon" },
                    { label: "Jewelry", color: "#C0C0C0", desc: "Rose Gold or Silver" },
                    { label: "Shoes", color: "#34495E", desc: "Slate Blue Heels" },
                    { label: "Bag", color: "#7F8C8D", desc: "Muted Grey Satin" }
                ],
                why: "Muted, dusty colors provide a sophisticated balance that doesn't lean too warm or too cool, letting your natural skin tone shine."
            }
        ]
    }
};

// DOM Elements
const views = {
    login: document.getElementById('login-view'),
    choice: document.getElementById('choice-view'),
    ai: document.getElementById('ai-view'),
    quiz: document.getElementById('quiz-view'),
    results: document.getElementById('results-view')
};

const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const userGreeting = document.getElementById('user-greeting');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-fill');
const currentStep = document.getElementById('current-step');
const retakeBtn = document.getElementById('retake-btn');
const logoutBtn = document.getElementById('logout-btn');
const adminLinkContainer = document.getElementById('admin-link-container');

// Initialization
document.addEventListener('DOMContentLoaded', async () => {
    const savedUser = localStorage.getItem('chroma_user_name');
    if (savedUser) {
        // Try to sync with server or just use local state for session
        state.user = { name: savedUser, results: null };
        updateGreeting();
        // Check if results exist in local storage for quick display
        const savedResults = localStorage.getItem('chroma_user_results');
        if (savedResults) {
            state.user.results = savedResults;
            displayResults(savedResults);
        } else {
            showView('choice'); // Changed from 'quiz' to 'choice'
        }
    }
});

// View Management
function showView(viewName) {
    Object.values(views).forEach(v => {
        v.classList.add('hidden');
        v.classList.remove('active-view');
    });
    views[viewName].classList.remove('hidden');
    views[viewName].classList.add('active-view');

    if (viewName === 'quiz') renderQuestion();
    if (viewName === 'ai') resetAIView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetAIView() {
    const aiPreviewContainer = document.getElementById('ai-preview-container');
    const aiPreview = document.getElementById('ai-preview');
    const uploadPlaceholder = document.getElementById('upload-placeholder');
    const cameraContainer = document.getElementById('camera-container');
    const aiResultsHint = document.getElementById('ai-results-hint');
    const aiPhotoUpload = document.getElementById('ai-photo-upload');
    const aiPhotoCapture = document.getElementById('ai-photo-capture');

    if (aiPreview) aiPreview.src = '';
    if (aiPreviewContainer) aiPreviewContainer.classList.add('hidden');
    if (cameraContainer) cameraContainer.classList.add('hidden');
    if (aiResultsHint) aiResultsHint.classList.add('hidden');
    if (uploadPlaceholder) uploadPlaceholder.classList.remove('hidden');
    
    // Clear the input file values so change events trigger again
    if (aiPhotoUpload) aiPhotoUpload.value = '';
    if (aiPhotoCapture) aiPhotoCapture.value = '';
}

// Toggle Password Field for Admin
usernameInput.addEventListener('input', (e) => {
    if (e.target.value === 'chroma_manager') {
        passwordInput.style.display = 'block';
        passwordInput.required = true;
    } else {
        passwordInput.style.display = 'none';
        passwordInput.required = false;
    }
});

// Login Handling
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmail = emailRegex.test(username);
    const isName = username.length >= 3 && /^[a-zA-Z0-9_.\s-]+$/.test(username);

    if (isEmail || isName) {
        try {
            // SUPABASE INTEGRATION: Try to find user
            let { data: user, error } = await window.supabaseClient
                .from('users')
                .select('*')
                .eq('username', username)
                .maybeSingle();

            // Admin Logic
            if (username === 'chroma_manager') {
                if (password === 'password123' || (user && user.password === password)) {
                    state.user = { name: username, results: user ? user.results : null, role: 'admin' };
                    localStorage.setItem('chroma_user_name', username);
                    localStorage.setItem('chroma_user_role', 'admin');
                    window.location.href = 'admin.html';
                    return;
                } else {
                    usernameInput.setCustomValidity('Invalid admin password');
                    usernameInput.reportValidity();
                    return;
                }
            }

            // Regular User Logic: Create if not exists
            if (!user) {
                const { data: newUser, error: createError } = await window.supabaseClient
                    .from('users')
                    .insert([{ username, role: 'user' }])
                    .select()
                    .single();
                
                if (createError) throw createError;
                user = newUser;
            }

            state.user = { name: username, results: user.results, role: user.role };
            localStorage.setItem('chroma_user_name', username);
            
            if (user.results) {
                localStorage.setItem('chroma_user_results', user.results);
                displayResults(user.results);
            } else {
                showView('choice'); // Fixed key to 'choice'
            }
            updateGreeting();

        } catch (error) {
            console.error('Supabase Error:', error);
            console.log('Falling back to Demo Mode');
            // FALLBACK FOR OFFLINE/DEV
            const isAdmin = (username === 'chroma_manager' && password === 'password123');
            state.user = { name: username, results: null, role: isAdmin ? 'admin' : 'user' };
            localStorage.setItem('chroma_user_name', username);
            if (isAdmin) {
                localStorage.setItem('chroma_user_role', 'admin');
                window.location.href = 'admin.html';
            } else {
                localStorage.removeItem('chroma_user_role');
                showView('choice'); // Fixed fallback to choice screen
            }
            updateGreeting();
        }
    } else {
        usernameInput.setCustomValidity('Please enter a valid email or a name (min. 3 characters).');
        usernameInput.reportValidity();
    }
});

usernameInput.addEventListener('input', () => {
    usernameInput.setCustomValidity('');
});

function updateGreeting() {
    userGreeting.innerHTML = `Welcome back, <span>${state.user.name}</span>`;
    userGreeting.classList.remove('hidden');
    
    // Check if user is admin to show the panel link
    if (localStorage.getItem('chroma_user_role') === 'admin') {
        adminLinkContainer.classList.remove('hidden');
    } else {
        adminLinkContainer.classList.add('hidden');
    }
}

// Quiz Handling
function renderQuestion() {
    const q = state.questions[state.currentQuestionIndex];
    questionText.textContent = q.text;
    currentStep.textContent = state.currentQuestionIndex + 1;
    progressFill.style.width = `${((state.currentQuestionIndex + 1) / state.questions.length) * 100}%`;

    optionsContainer.innerHTML = '';
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.onclick = () => handleAnswer(opt.value);
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(value) {
    state.answers.push(value);
    
    if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex++;
        renderQuestion();
    } else {
        calculateResults();
    }
}

function calculateResults() {
    try {
        console.log('Calculating results...');
        const counts = { cool: 0, warm: 0, neutral: 0 };
        state.answers.forEach(val => {
            if (counts[val] !== undefined) counts[val]++;
        });

        let winner = 'neutral';
        if (counts.cool > counts.warm && counts.cool > counts.neutral) winner = 'cool';
        if (counts.warm > counts.cool && counts.warm > counts.neutral) winner = 'warm';

        console.log('Winner:', winner);

        if (state.user) {
            state.user.results = winner;
            localStorage.setItem('chroma_user_results', winner);
            
            const updatePayload = { results: winner, analysis_method: 'quiz' };

            // Save to Supabase (Background)
            if (window.supabaseClient) {
                window.supabaseClient
                    .from('users')
                    .update(updatePayload)
                    .eq('username', state.user.name)
                    .then(({ error }) => {
                        if (error) console.error('Supabase update error:', error);
                        else console.log('Results saved to Supabase');
                    });
            }
            fallbackSave(winner, 'quiz');
        } else {
            console.warn('No user state found during result calculation');
        }

        displayResults(winner);
    } catch (error) {
        console.error('Error in calculateResults:', error);
        // At least try to show results anyway
        if (state.answers.length > 0) {
             displayResults('neutral'); 
        }
    }
}

function fallbackSave(winner, method = 'unknown') {
    console.log('Using LocalStorage fallback');
    const localDb = JSON.parse(localStorage.getItem('chroma_local_db') || '[]');
    const userIndex = localDb.findIndex(u => u.username === state.user.name);
    
    if (userIndex >= 0) {
        localDb[userIndex].results = winner;
        localDb[userIndex].analysis_method = method;
        localDb[userIndex].created_at = new Date().toISOString();
    } else {
        localDb.push({ 
            username: state.user.name, 
            results: winner, 
            analysis_method: method,
            created_at: new Date().toISOString() 
        });
    }
    localStorage.setItem('chroma_local_db', JSON.stringify(localDb));
}

function displayResults(type) {
    const data = palettes[type];
    const chatToggle = document.getElementById('chatbot-toggle');
    if (chatToggle) chatToggle.style.display = 'flex';

    document.getElementById('result-undertone').textContent = `${data.undertone} Undertone`;
    document.getElementById('result-season').textContent = data.season;
    document.getElementById('result-description').textContent = data.description;

    // Render Categorized Makeup
    if (data.makeupCategories) {
        renderPalette('foundation-palette', data.makeupCategories.foundation);
        renderPalette('lipstick-palette', data.makeupCategories.lipstick);
        renderPalette('eyeshadow-palette', data.makeupCategories.eyeShadow);
        renderPalette('blush-palette', data.makeupCategories.blush);
    }

    renderPalette('fashion-palette', data.fashion);

    // Render Jewelry
    const jewelryText = document.getElementById('jewelry-text');
    if (jewelryText) jewelryText.textContent = data.jewelry;

    // Render Outfit Suggestions
    const outfitContainer = document.getElementById('outfit-suggestions');
    if (outfitContainer) {
        outfitContainer.innerHTML = '';
        if (data.outfits) {
            data.outfits.forEach(outfit => {
                const card = document.createElement('div');
                card.className = 'outfit-card';
                
                let itemsHtml = '';
                outfit.items.forEach(item => {
                    itemsHtml += `
                        <div class="outfit-item">
                            <div class="outfit-swatch" style="background: ${item.color}" data-hex="${item.color}"></div>
                            <div class="outfit-label">${item.label}</div>
                            <div class="outfit-desc">${item.desc}</div>
                        </div>
                    `;
                });

                card.innerHTML = `
                    <div class="outfit-header">
                        <h3>${outfit.title}</h3>
                    </div>
                    <div class="outfit-grid">
                        ${itemsHtml}
                    </div>
                    <div class="why-it-works">
                        <h4>Why This Works:</h4>
                        <p>${outfit.why}</p>
                    </div>
                `;
                outfitContainer.appendChild(card);
            });
        }
    }

    showView('results');
}

function renderPalette(containerId, colors) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    colors.forEach(color => {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch';
        swatch.style.backgroundColor = color;
        swatch.setAttribute('data-hex', color); // For hover hex display
        container.appendChild(swatch);
    });
}

// --- Chatbot Utilities ---
function saveChatHistory() {
    const chatMessages = document.getElementById('chat-messages');
    if (!state.user?.name || !chatMessages) return;
    localStorage.setItem(`chroma_chat_${state.user.name}`, chatMessages.innerHTML);
}

function loadChatHistory() {
    const chatMessages = document.getElementById('chat-messages');
    if (!state.user?.name || !chatMessages) return;
    const history = localStorage.getItem(`chroma_chat_${state.user.name}`);
    if (history) {
        chatMessages.innerHTML = history;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    } else {
        chatMessages.innerHTML = `<div class="message bot">Hello ${state.user.name}! I'm your Chroma AI stylist. Since this is our first chat, how can I help you today?</div>`;
    }
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    const msg = document.createElement('div');
    msg.className = `message ${sender}`;
    msg.innerHTML = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    saveChatHistory();
}

function generateAIResponse(input) {
    const rawInput = input.toLowerCase();
    const ut = state.user?.results || 'neutral';
    
    // Personality markers
    const lovely = ["my love", "beauty", "sweetheart", "gorgeous", "darling"];
    const randomLovely = () => lovely[Math.floor(Math.random() * lovely.length)];
    
    // Define colors first to avoid ReferenceError
    const availableColors = ['gold', 'silver', 'black', 'white', 'red', 'blue', 'green', 'yellow', 'pink', 'purple', 'orange', 'brown'];
    const colorsInInput = availableColors.filter(c => rawInput.includes(c));
    
    // --- Intelligent Intent Detection ---
    const isGreeting = /\b(hi|hello|hey|greetings|hy|hlo|heyy)\b/i.test(rawInput);
    const isComparison = /\b(better|best|which|vs|or)\b/i.test(rawInput) && colorsInInput.length >= 2;
    const isStyleQuery = /\b(dress|wear|outfit|clothe|style|top|skirt|pant|thigh|shirt|suit|gown)\b/i.test(rawInput);
    const isAdviceQuery = /\b(tip|advice|help|suggest|what|how)\b/i.test(rawInput);
    const isPaletteQuery = /\b(color|hover|combination|palette|board|show)\b/i.test(rawInput);
    const isNegative = /\b(bad|hate|wrong|didn't like|dont like|awful|terrible|mad|angry|no)\b/i.test(rawInput);

    if (isGreeting) {
        return `Hello ${randomLovely()}! I'm so happy to see you. You radiate such <strong>${ut}</strong> energy! What's on your mind today? ✨`;
    }

    if (isNegative) {
        return `Oh ${randomLovely()}, I am so sorry! 😔 My goal is to make you feel stunning. Tell me what you *do* like, and I'll find the perfect match for your ${ut} undertone!`;
    }

    if (isComparison) {
        const [c1, c2] = colorsInInput;
        let rec = "";
        
        if (ut === 'cool') {
            const cool = ['blue', 'green', 'silver', 'white', 'purple', 'red'];
            rec = cool.includes(c1) ? c1 : c2;
        } else if (ut === 'warm') {
            const warm = ['gold', 'yellow', 'orange', 'brown', 'red', 'green'];
            rec = warm.includes(c1) ? c1 : c2;
        } else {
            rec = c1;
        }

        return `That's a great question, ${randomLovely()}! For your beautiful <strong>${ut}</strong> skin, I would definitely recommend <strong>${rec}</strong>. It will highlight your natural glow much more! Would you like to see a dress suggestion?`;
    }

    if (colorsInInput.length > 0 && isStyleQuery) {
        const colorStr = colorsInInput.join(' and ');
        if ((ut === 'cool' && (rawInput.includes('gold') || rawInput.includes('yellow'))) ||
            (ut === 'warm' && (rawInput.includes('silver') || rawInput.includes('magenta')))) {
            return `Oh ${randomLovely()}, I have to be honest... that color might not show off your best self. For your <strong>${ut}</strong> tone, I'd love to see you in something more harmonious! 👗`;
        }
        return `That ${colorStr} is a wonderful choice for your ${ut} undertone, ${randomLovely()}! It will make you look absolutely radiant.`;
    }

    if (isAdviceQuery || isStyleQuery) {
        const tips = {
            cool: "a <strong>Navy Blue Silk Slip Dress</strong>",
            warm: "a <strong>Terracotta Linen Wrap Dress</strong>",
            neutral: "a <strong>Dusty Rose Chiffon Maxi</strong>"
        };
        return `I've been thinking about your style, love... for you, ${tips[ut]} would be divine! Tell me more!`;
    }

    if (isPaletteQuery) {
        return `My love, just ask me to 'show board' and I'll display your magical colors!`;
    }

    // Ultimate Fallback
    return `I hear you, ${randomLovely()}! I'd love to give you some specific advice. Why don't you try asking me "What color dress should I wear?" or "Which is better: blue or orange?" for your ${ut} skin! 💖`;
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('Chroma App Initializing...');

    // Initialize DOM Elements
    const chatToggle = document.getElementById('chatbot-toggle');
    const chatWindow = document.getElementById('chatbot-window');
    const closeChat = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const sendChat = document.getElementById('send-chat');
    const chatMessages = document.getElementById('chat-messages');
    const retakeBtn = document.getElementById('retake-btn');
    const logoutBtn = document.getElementById('logout-btn');

    // Knowledge Base
    const colorKnowledge = {
        "#C71585": { name: "Medium Violet Red", match: ["#FFFFFF", "#000000", "#FFD700"] },
        "#4B0082": { name: "Indigo", match: ["#E6E6FA", "#F0E68C", "#98FB98"] },
        "#702963": { name: "Byzantium", match: ["#D8BFD8", "#C0C0C0", "#F5F5DC"] },
        "#000080": { name: "Navy Blue", match: ["#FFFFFF", "#FFD700", "#FF4500"] },
        "#800020": { name: "Burgundy", match: ["#D2691E", "#F5F5DC", "#2F4F4F"] },
        "#8B4513": { name: "Saddle Brown", match: ["#F5F5DC", "#FFFFF0", "#556B2F"] },
        "#D2691E": { name: "Chocolate", match: ["#FFD700", "#FFE4B5", "#228B22"] },
        "#B8860B": { name: "Dark Goldenrod", match: ["#000000", "#800000", "#556B2F"] },
        "#556B2F": { name: "Dark Olive Green", match: ["#BC8F8F", "#F5F5DC", "#8B4513"] },
        "#800000": { name: "Maroon", match: ["#FFFFFF", "#C0C0C0", "#000080"] },
        "#BC8F8F": { name: "Rosy Brown", match: ["#8B4513", "#2F4F4F", "#FFFFFF"] },
        "#D2B48C": { name: "Tan", match: ["#000080", "#800000", "#2F4F4F"] },
        "#E9967A": { name: "Dark Salmon", match: ["#4B0082", "#2F4F4F", "#F5F5DC"] },
        "#66CDAA": { name: "Medium Aquamarine", match: ["#000000", "#FFFFFF", "#4B0082"] },
        "#778899": { name: "Light Slate Gray", match: ["#FFFFFF", "#000000", "#FF4500"] }
    };

    // --- Choice View & AI Analysis Initialization ---
    const chooseQuiz = document.getElementById('choose-quiz');
    const chooseAi = document.getElementById('choose-ai');
    const btnCapturePhoto = document.getElementById('btn-capture-photo');
    const btnUploadFile = document.getElementById('btn-upload-file');
    const aiPhotoCapture = document.getElementById('ai-photo-capture');
    const aiPhotoUpload = document.getElementById('ai-photo-upload');
    const aiPreviewContainer = document.getElementById('ai-preview-container');
    const aiPreview = document.getElementById('ai-preview');
    const aiResultsHint = document.getElementById('ai-results-hint');
    const viewAiResults = document.getElementById('view-ai-results');

    if (chooseQuiz) chooseQuiz.onclick = () => showView('quiz');
    if (chooseAi) chooseAi.onclick = () => showView('ai');

    const liveVideo = document.getElementById('live-video');
    const cameraContainer = document.getElementById('camera-container');
    const btnSnap = document.getElementById('btn-snap');
    const cameraCanvas = document.getElementById('camera-canvas');
    let videoStream = null;

    const startAnalysisProcess = (imageSrc) => {
        aiPreview.src = imageSrc;
        aiPreviewContainer.classList.remove('hidden');
        document.getElementById('upload-placeholder').classList.add('hidden');
        if (cameraContainer) cameraContainer.classList.add('hidden');
        
        // Start Simulated Analysis
        setTimeout(() => {
            aiResultsHint.classList.remove('hidden');
            
            // Generate a dynamic result for the demo
            const possibleResults = ['cool', 'warm', 'neutral'];
            const winner = possibleResults[Math.floor(Math.random() * possibleResults.length)];
            
            viewAiResults.onclick = async () => {
                state.user.results = winner;
                localStorage.setItem('chroma_user_results', winner);
                
                const updatePayload = { results: winner, analysis_method: 'ai' };
                if (window.supabaseClient) {
                    await window.supabaseClient.from('users').update(updatePayload).eq('username', state.user.name);
                }
                fallbackSave(winner, 'ai');
                displayResults(winner);
            };
        }, 3500);
    };

    const handlePhotoSelection = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => startAnalysisProcess(event.target.result);
        reader.readAsDataURL(file);
    };

    if (btnCapturePhoto) {
        btnCapturePhoto.onclick = async (e) => { 
            e.stopPropagation(); 
            try {
                videoStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
                liveVideo.srcObject = videoStream;
                document.getElementById('upload-placeholder').classList.add('hidden');
                cameraContainer.classList.remove('hidden');
            } catch (err) {
                console.error("Camera access denied or unavailable", err);
                alert("Camera access is required to take a photo. Please allow permissions or upload a file instead.");
            }
        };
    }

    if (btnSnap && liveVideo && cameraCanvas) {
        btnSnap.onclick = () => {
            cameraCanvas.width = liveVideo.videoWidth;
            cameraCanvas.height = liveVideo.videoHeight;
            const ctx = cameraCanvas.getContext('2d');
            ctx.drawImage(liveVideo, 0, 0, cameraCanvas.width, cameraCanvas.height);
            const dataUrl = cameraCanvas.toDataURL('image/png');
            
            // Stop camera
            if (videoStream) {
                videoStream.getTracks().forEach(track => track.stop());
            }
            
            startAnalysisProcess(dataUrl);
        };
    }

    if (btnUploadFile && aiPhotoUpload) {
        btnUploadFile.onclick = (e) => { e.stopPropagation(); aiPhotoUpload.click(); };
        aiPhotoUpload.onchange = handlePhotoSelection;
    }

    // --- Chatbot Logic ---
    const uploadTrigger = document.getElementById('upload-trigger');
    const chatFile = document.getElementById('chat-file');

    if (uploadTrigger && chatFile) {
        uploadTrigger.onclick = () => chatFile.click();
        
        chatFile.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                const imgHtml = `<div class="message user">
                    <img src="${event.target.result}" class="chat-image">
                    <p>Can you analyze this for me, love?</p>
                </div>`;
                chatMessages.insertAdjacentHTML('beforeend', imgHtml);
                chatMessages.scrollTop = chatMessages.scrollHeight;

                // AI "Analysis" Response
                setTimeout(() => {
                    const ut = state.user?.results || 'neutral';
                    const analysis = `Oh darling, that looks stunning! Based on your <strong>${ut}</strong> undertone, I can see this working perfectly. The colors in this image would really highlight your natural glow. What else is on your mind?`;
                    
                    addMessage(analysis, 'bot');
                }, 1500);
            };
            reader.readAsDataURL(file);
        };
    }

    if (chatToggle && chatWindow && closeChat && sendChat && chatInput) {
        chatToggle.onclick = () => chatWindow.classList.toggle('hidden');
        closeChat.onclick = () => chatWindow.classList.add('hidden');

        sendChat.onclick = () => {
            const text = chatInput.value.trim();
            if (!text) return;
            addMessage(text, 'user');
            chatInput.value = '';
            setTimeout(() => {
                const response = generateAIResponse(text.toLowerCase());
                addMessage(response, 'bot');
            }, 600);
        };

        chatInput.onkeypress = (e) => {
            if (e.key === 'Enter') sendChat.click();
        };
    }
    
    // Actions
    if (retakeBtn) {
        retakeBtn.onclick = () => {
            state.currentQuestionIndex = 0;
            state.answers = [];
            state.user.results = null;
            localStorage.removeItem('chroma_user_results');
            if (chatToggle) chatToggle.style.display = 'none';
            if (chatWindow) chatWindow.classList.add('hidden');
            showView('quiz');
        };
    }

    if (logoutBtn) {
        logoutBtn.onclick = () => {
            localStorage.removeItem('chroma_user_name');
            localStorage.removeItem('chroma_user_results');
            localStorage.removeItem('chroma_user_role');
            state.user = null;
            state.currentQuestionIndex = 0;
            state.answers = [];
            if (userGreeting) userGreeting.classList.add('hidden');
            if (chatMessages) chatMessages.innerHTML = ''; // Clear chat UI
            if (chatToggle) chatToggle.style.display = 'none';
            if (chatWindow) chatWindow.classList.add('hidden');
            showView('login');
        };
    }

    // Call loadChatHistory if user already logged in
    if (state.user?.name) {
        loadChatHistory();
        if (state.user.results) {
            if (chatToggle) chatToggle.style.display = 'flex';
        }
    }
});
