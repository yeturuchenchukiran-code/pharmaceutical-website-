// AuraPharma Core Application Script

// 1. MEDICINE DATABASE
const medicines = [
    {
        id: 1,
        name: "Amoxicillin 500mg",
        category: "prescription",
        price: 24.50,
        description: "Broad-spectrum penicillin antibiotic used to treat bacterial infections such as pneumonia, tonsillitis, and urinary tract infections.",
        uses: "Bacterial infections, ear infections, throat infections, dental abscesses.",
        dosage: "Take 1 capsule 3 times a day (every 8 hours) with or without food. Finish the complete course.",
        sideEffects: "Nausea, diarrhea, skin rash, oral thrush.",
        precautions: "Do not take if allergic to penicillin. Inform doctor about kidney disorders or asthma.",
        artType: "pill-cap"
    },
    {
        id: 2,
        name: "Atorvastatin 20mg",
        category: "prescription",
        price: 32.00,
        description: "Statin medication used to prevent cardiovascular disease in those at high risk and lower lipid levels (cholesterol).",
        uses: "Hypercholesterolemia, prevention of cardiovascular diseases.",
        dosage: "Take 1 tablet daily in the evening, with or without food.",
        sideEffects: "Headache, muscle pain (myalgia), joint pain, mild diarrhea.",
        precautions: "Avoid excessive grapefruit juice. Notify pharmacist immediately if you experience unexplained muscle pain or weakness.",
        artType: "pill-cap"
    },
    {
        id: 3,
        name: "Lisinopril 10mg",
        category: "prescription",
        price: 18.25,
        description: "ACE inhibitor medication used to treat high blood pressure, heart failure, and after heart attacks.",
        uses: "Hypertension, congestive heart failure, post-myocardial infarction.",
        dosage: "Take 1 tablet daily at approximately the same time every day.",
        sideEffects: "Dry cough, dizziness, headache, fatigue.",
        precautions: "Do not use if pregnant. Check blood pressure regularly. Avoid potassium supplements unless directed.",
        artType: "pill-cap"
    },
    {
        id: 4,
        name: "Metformin 850mg",
        category: "prescription",
        price: 15.80,
        description: "First-line medication for the treatment of type 2 diabetes, particularly in people who are overweight.",
        uses: "Type 2 diabetes mellitus, insulin resistance management.",
        dosage: "Take 1 tablet twice daily with breakfast and dinner to reduce stomach upset.",
        sideEffects: "Nausea, abdominal pain, metallic taste, diarrhea.",
        precautions: "Monitor kidney functions. Avoid excessive alcohol intake. Discontinue temporarily before contrast-dye scans.",
        artType: "pill-cap"
    },
    {
        id: 5,
        name: "Paracetamol 500mg",
        category: "otc",
        price: 6.50,
        description: "Common analgesic and antipyretic medication used to treat fever and mild-to-moderate pain.",
        uses: "Headache, toothache, muscle aches, reducing fever, cold & flu relief.",
        dosage: "1 to 2 tablets every 4 to 6 hours as needed. Do not exceed 8 tablets in 24 hours.",
        sideEffects: "Extremely rare at therapeutic doses. Skin rashes may occur occasionally.",
        precautions: "Never exceed the maximum dose. Taking too much paracetamol can cause serious, irreversible liver damage.",
        artType: "pill-cap"
    },
    {
        id: 6,
        name: "Ibuprofen 400mg",
        category: "otc",
        price: 7.90,
        description: "Nonsteroidal anti-inflammatory drug (NSAID) used for treating pain, fever, and inflammation.",
        uses: "Joint inflammation, menstrual cramps, dental pain, backaches, headaches.",
        dosage: "Take 1 tablet with food or milk every 6 hours. Maximum 3 tablets daily.",
        sideEffects: "Stomach upset, heartburn, headache, mild drowsiness.",
        precautions: "Avoid if you have a history of stomach ulcers, asthma, or kidney conditions. Take with food.",
        artType: "pill-cap"
    },
    {
        id: 7,
        name: "Cetirizine 10mg (Allergy Relief)",
        category: "otc",
        price: 11.20,
        description: "Second-generation antihistamine used in the treatment of hay fever, allergies, angioedema, and hives.",
        uses: "Runny nose, sneezing, watery eyes, skin itching, allergic reactions.",
        dosage: "Take 1 tablet daily with a glass of water.",
        sideEffects: "Mild drowsiness, dry mouth, headache, sore throat.",
        precautions: "Use caution when driving. Limit alcohol consumption while taking antihistamines.",
        artType: "pill-cap"
    },
    {
        id: 8,
        name: "Vitamin C 1000mg + Zinc",
        category: "wellness",
        price: 14.50,
        description: "Effervescent immune support supplements packed with antioxidant Vitamin C and essential Zinc.",
        uses: "Immune defense boosting, dietary supplement, fatigue recovery.",
        dosage: "Dissolve 1 effervescent tablet in a glass of water (200ml) daily. Drink immediately.",
        sideEffects: "None under normal recommended use. Excessive intake may cause mild diarrhea.",
        precautions: "Store in a cool, dry place. Keep tube tightly closed.",
        artType: "pill-wellness"
    },
    {
        id: 9,
        name: "AuraVits Premium Multivitamins",
        category: "wellness",
        price: 19.99,
        description: "A comprehensive formula of 24 vitamins, minerals, and bio-nutrients optimized for daily energy, bone health, and heart support.",
        uses: "Daily nutritional support, combating fatigue, overall health maintenance.",
        dosage: "Take 1 capsule daily with your breakfast.",
        sideEffects: "Mild stomach discomfort or nausea if taken on an empty stomach.",
        precautions: "Contains iron. Do not exceed the daily dose. Keep away from children.",
        artType: "pill-wellness"
    },
    {
        id: 10,
        name: "Melatonin 5mg",
        category: "wellness",
        price: 13.40,
        description: "Hormone supplement that regulates sleep-wake cycles. Ideal for temporary sleeplessness or jet lag recovery.",
        uses: "Insomnia relief, jet lag adjustments, sleep cycle regulation.",
        dosage: "Take 1 tablet 30 to 60 minutes before bedtime.",
        sideEffects: "Daytime drowsiness, vivid dreams, mild headaches.",
        precautions: "Do not drive or operate machinery for at least 5 hours after taking melatonin.",
        artType: "pill-wellness"
    },
    {
        id: 11,
        name: "Cerave Hydrating Cleanser",
        category: "skincare",
        price: 16.50,
        description: "Gentle non-foaming face wash with three essential ceramides and hyaluronic acid to cleanse and hydrate skin.",
        uses: "Daily facial cleansing, dry skin hydration, restoring skin barrier.",
        dosage: "Wet skin with lukewarm water. Massage cleanser into skin in a gentle circular motion. Rinse.",
        sideEffects: "Extremely well tolerated. Minor redness or tingling in rare hypersensitive skin types.",
        precautions: "For external use only. Avoid direct contact with eyes.",
        artType: "skincare"
    },
    {
        id: 12,
        name: "Avene Thermal Spring Water Spray",
        category: "skincare",
        price: 18.00,
        description: "Soothing thermal water spray clinically proven to calm, soothe, and soften sensitive skin.",
        uses: "Skin redness reduction, hydration, soothing sunburns or facial rashes.",
        dosage: "Spray a fine mist onto the skin. Leave on for a few minutes, then gently pat dry.",
        sideEffects: "Hypoallergenic. No known side effects.",
        precautions: "Do not puncture or incinerate container.",
        artType: "skincare"
    }
];

// Doctors Data
const doctors = {
    mitchell: {
        name: "Dr. Sarah Mitchell",
        status: "Ready for consultation • AuraPharma Verified",
        initials: "SM",
        chatHistory: [
            { sender: 'doctor', text: "Hello! I am Dr. Mitchell, your online consulting pharmacist. How can I help you today? Please feel free to ask about dosage recommendations, potential drug side effects, or general symptoms.", time: "14:45" }
        ],
        responses: [
            { keywords: ["ibuprofen", "aspirin"], text: "Ibuprofen and Aspirin are both NSAIDs (non-steroidal anti-inflammatory drugs). Taking them together increases the risk of stomach irritation, ulcers, or bleeding. If you need pain relief while taking aspirin, Tylenol (Paracetamol) is generally a safer alternative. Do you want me to recommend Paracetamol?" },
            { keywords: ["cold", "flu", "cough"], text: "For general cold and flu symptoms, rest and hydration are key. For congestion and fever, Paracetamol 500mg helps reduce fever and relieves body aches. I'd also recommend Vitamin C + Zinc to support your immune system. You can add them directly to your cart in the catalog below!" },
            { keywords: ["amoxicillin", "antibiotic"], text: "Amoxicillin is a prescription-only antibiotic. If you have an active prescription, you can upload it in the 'Upload Prescription' section. Remember, antibiotics only treat bacterial infections, not viral colds or flu. Do you need details on how to upload your prescription?" },
            { keywords: ["cholesterol", "atorvastatin"], text: "Atorvastatin is effective in lowering bad cholesterol (LDL) and raising good cholesterol (HDL). Take it consistently in the evening, and avoid grapefruit juice as it increases active levels of the drug in your body. Have you had your cholesterol levels checked recently?" },
            { keywords: ["thank", "thanks"], text: "You're very welcome! Let me know if you need clarification on dosage, usage, or any other items. Stay healthy!" }
        ],
        defaultResponse: "That is an important health query. For mild symptoms or general questions, we have excellent OTC products like Paracetamol (for aches) and Vitamin C (for immunity). Could you describe your symptoms or specify the medicine you are referring to so I can guide you better?"
    },
    reynolds: {
        name: "Dr. Andrew Reynolds, MD",
        status: "Active • General Physician",
        initials: "AR",
        chatHistory: [
            { sender: 'doctor', text: "Welcome to AuraPharma Online Clinic. I am Dr. Reynolds. I can help with clinical symptom assessments, lifestyle choices, and general practitioner inquiries. What brings you in today?", time: "14:46" }
        ],
        responses: [
            { keywords: ["blood pressure", "hypertension", "lisinopril"], text: "Lisinopril is highly effective for controlling high blood pressure. Along with your medication, reducing dietary sodium, regular walking, and monitoring your pressure twice daily is essential. Do you have a home blood pressure monitor?" },
            { keywords: ["diabetes", "metformin", "sugar"], text: "Metformin helps improve insulin sensitivity and lower blood glucose. Taking it with meals reduces stomach side effects. Make sure to combine it with a low-glycemic diet and regular activity. Let me know if you are experiencing side effects like nausea." },
            { keywords: ["headache", "migraine"], text: "Migraines can be triggered by stress, screen time, or diet. For sudden acute headaches, Ibuprofen 400mg with a glass of water can help. If headaches are daily or accompanied by vision issues, please schedule a full consultation so we can investigate." }
        ],
        defaultResponse: "Understood. As a physician, I recommend scheduling a comprehensive audio/video consultation call via the 'Schedule Call' tab above if you need a diagnostic check or custom prescription renewal."
    },
    patel: {
        name: "Dr. Karen Patel",
        status: "Away • Nutrition Specialist",
        initials: "KP",
        chatHistory: [
            { sender: 'doctor', text: "Hello! I am Dr. Patel. I specialize in child nutrition, wellness supplements, and dietary choices. Although I'm currently offline, you can leave an inquiry here or schedule a future appointment.", time: "14:47" }
        ],
        responses: [
            { keywords: ["vitamin", "multivitamin"], text: "AuraVits Premium is a wonderful choice for active individuals. For children, a diet rich in organic fruits, leafy greens, and appropriate calcium is best. Supplementation should be tailored. Would you like me to analyze a specific dietary need?" }
        ],
        defaultResponse: "Thank you for your query. I am currently offline. Please use the 'Schedule Call' tab to secure a slot for later this week, or check out our Wellness catalog for high-quality daily vitamins!"
    }
};

// 2. STATE
let cart = [];
let activeCategory = 'all';
let catalogSearchQuery = '';
let promoApplied = false;
const promoCodeText = "AURAFREE";
let activeDocId = 'mitchell';

// 3. UI ELEMENT SELECTORS
document.addEventListener('DOMContentLoaded', () => {
    // DOM Cache
    const productsContainer = document.getElementById('products-container');
    const catalogSearchInput = document.getElementById('catalog-search');
    const heroSearchInput = document.getElementById('hero-search');
    const searchSuggestions = document.getElementById('search-suggestions');
    const categoryTabs = document.querySelectorAll('.category-tabs .tab-btn');
    
    // Cart elements
    const cartToggle = document.getElementById('cart-toggle');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartClose = document.getElementById('cart-close');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartEmptyState = document.getElementById('cart-empty-state');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartSummary = document.getElementById('cart-summary');
    const cartCountBadge = document.querySelector('.cart-count');
    const btnCartShopNow = document.getElementById('btn-cart-shop-now');
    
    // Checkout Summary details
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryDelivery = document.getElementById('summary-delivery');
    const summaryTotal = document.getElementById('summary-total');
    const promoCodeInput = document.getElementById('promo-code-input');
    const applyPromoBtn = document.getElementById('apply-promo-btn');
    const promoDiscountRow = document.getElementById('promo-discount-row');
    const summaryDiscount = document.getElementById('summary-discount');
    const btnCheckout = document.getElementById('btn-checkout');

    // Detail Modal Elements
    const detailModalBackdrop = document.getElementById('detail-modal-backdrop');
    const modalContentPlaceholder = document.getElementById('modal-content-placeholder');
    const modalCloseBtn = document.getElementById('modal-close');

    // Success Modal Elements
    const successModalBackdrop = document.getElementById('success-modal-backdrop');
    const successDoneBtn = document.getElementById('success-done-btn');
    const checkoutOrderId = document.getElementById('checkout-order-id');

    // Prescription elements
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('prescription-file-input');
    const dropZoneContent = document.getElementById('drop-zone-content');
    const scannerContainer = document.getElementById('scanner-container');
    const scannerFilename = document.getElementById('scanner-filename');
    const scannerFilesize = document.getElementById('scanner-filesize');
    const scanComplete = document.getElementById('scan-complete');
    const scannedItemsTable = document.getElementById('scanned-items-table');
    const btnAddScannedToCart = document.getElementById('btn-add-scanned-to-cart');
    const btnResetScan = document.getElementById('btn-reset-scan');
    const stepUpload = document.getElementById('step-upload');
    const stepOcr = document.getElementById('step-ocr');
    const stepVerify = document.getElementById('step-verify');

    // Consultation elements
    const specialistCards = document.querySelectorAll('.specialist-card');
    const consoleDocInitials = document.getElementById('console-doc-initials');
    const consoleDocName = document.getElementById('console-doc-name');
    const consoleDocStatus = document.getElementById('console-doc-status');
    const consoleTabBtns = document.querySelectorAll('.console-tab');
    const consoleChatHistory = document.getElementById('console-chat-box');
    const consoleChatInput = document.getElementById('console-chat-input');
    const consoleChatSend = document.getElementById('console-chat-send');
    const tabChatMock = document.getElementById('tab-chat-mock');
    const tabAppointmentForm = document.getElementById('tab-appointment-form');
    const bookingForm = document.getElementById('booking-form');

    // AuraBot elements
    const aurabotToggle = document.getElementById('aurabot-toggle');
    const aurabotConsole = document.getElementById('aurabot-console');
    const aurabotClose = document.getElementById('aurabot-close');
    const aurabotMessagesBox = document.getElementById('aurabot-messages-box');
    const aurabotInput = document.getElementById('aurabot-input');
    const aurabotSendBtn = document.getElementById('aurabot-send');
    const botSuggestions = document.getElementById('bot-suggestions');

    // 4. INITIALIZATION
    renderProducts();
    updateCartCount();

    // 5. CATALOG RENDERING & FILTERING
    function renderProducts() {
        productsContainer.innerHTML = '';
        
        const filtered = medicines.filter(med => {
            const matchesCategory = activeCategory === 'all' || med.category === activeCategory;
            const matchesSearch = med.name.toLowerCase().includes(catalogSearchQuery.toLowerCase()) ||
                                  med.description.toLowerCase().includes(catalogSearchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            productsContainer.innerHTML = `
                <div class="no-products-msg text-center" style="grid-column: 1 / -1; padding: 40px; color: var(--text-muted);">
                    <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" stroke-width="1.5" fill="none" style="margin: 0 auto 16px auto; display: block; color: #CBD5E1;"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                    <h3>No medications found</h3>
                    <p>Try searching for a different drug name or adjust the category filter.</p>
                </div>
            `;
            return;
        }

        filtered.forEach(med => {
            const card = document.createElement('div');
            card.className = 'product-card';
            
            let badgeHtml = '';
            if (med.category === 'prescription') {
                badgeHtml = '<span class="product-badge-overlay rx-badge">Rx - Prescription</span>';
            } else if (med.category === 'otc') {
                badgeHtml = '<span class="product-badge-overlay otc-badge">OTC</span>';
            } else if (med.category === 'wellness') {
                badgeHtml = '<span class="product-badge-overlay wellness-badge">Wellness</span>';
            }

            let artClass = '';
            if (med.artType === 'pill-cap') artClass = 'art-pill-cap';
            else if (med.artType === 'pill-wellness') artClass = 'art-pill-wellness';
            else if (med.artType === 'skincare') artClass = 'art-skincare';

            card.innerHTML = `
                ${badgeHtml}
                <div class="product-image-container">
                    <div class="product-art">
                        <div class="${artClass}"></div>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-name" data-id="${med.id}">${med.name}</h3>
                    <p class="product-desc">${med.description}</p>
                    <div class="product-footer">
                        <span class="product-price">$${med.price.toFixed(2)}</span>
                        <button class="btn-add-cart" data-id="${med.id}" aria-label="Add to Cart">
                            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>
                </div>
            `;

            productsContainer.appendChild(card);
        });

        // Add Event Listeners for Dynamic Elements
        const addBtns = productsContainer.querySelectorAll('.btn-add-cart');
        addBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.getAttribute('data-id'));
                addToCart(id);
            });
        });

        const names = productsContainer.querySelectorAll('.product-name');
        names.forEach(name => {
            name.addEventListener('click', () => {
                const id = parseInt(name.getAttribute('data-id'));
                openDetailModal(id);
            });
        });
    }

    // Category click handler
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeCategory = tab.getAttribute('data-category');
            renderProducts();
        });
    });

    // Real-time catalog filtering
    catalogSearchInput.addEventListener('input', (e) => {
        catalogSearchQuery = e.target.value;
        renderProducts();
    });

    // 6. HERO AUTOCOMPLETE SEARCH
    heroSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query === '') {
            searchSuggestions.style.display = 'none';
            return;
        }

        const matches = medicines.filter(med => 
            med.name.toLowerCase().includes(query) || 
            med.description.toLowerCase().includes(query)
        ).slice(0, 5); // Limit 5 suggestions

        if (matches.length === 0) {
            searchSuggestions.innerHTML = `<div style="padding: 12px 18px; font-size: 13px; color: var(--text-muted);">No matches found</div>`;
        } else {
            searchSuggestions.innerHTML = '';
            matches.forEach(match => {
                const row = document.createElement('div');
                row.className = 'suggestion-item';
                row.innerHTML = `
                    <span class="suggestion-name">${match.name}</span>
                    <span class="suggestion-cat">${match.category.toUpperCase()}</span>
                `;
                row.addEventListener('click', () => {
                    heroSearchInput.value = match.name;
                    searchSuggestions.style.display = 'none';
                    openDetailModal(match.id);
                });
                searchSuggestions.appendChild(row);
            });
        }
        searchSuggestions.style.display = 'block';
    });

    // Hide suggestions on clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.hero-search-container')) {
            searchSuggestions.style.display = 'none';
        }
    });

    document.getElementById('hero-search-btn').addEventListener('click', () => {
        const query = heroSearchInput.value.trim();
        if (query !== '') {
            // Scroll to catalog section, set filter to all, search
            activeCategory = 'all';
            categoryTabs.forEach(t => {
                if (t.getAttribute('data-category') === 'all') t.classList.add('active');
                else t.classList.remove('active');
            });
            catalogSearchInput.value = query;
            catalogSearchQuery = query;
            renderProducts();
            document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
        }
    });

    // 7. DETAIL MODAL OPERATING
    function openDetailModal(id) {
        const med = medicines.find(m => m.id === id);
        if (!med) return;

        let badgeClass = 'otc-badge';
        if (med.category === 'prescription') badgeClass = 'rx-badge';
        else if (med.category === 'wellness') badgeClass = 'wellness-badge';

        let artClass = '';
        if (med.artType === 'pill-cap') artClass = 'art-pill-cap';
        else if (med.artType === 'pill-wellness') artClass = 'art-pill-wellness';
        else if (med.artType === 'skincare') artClass = 'art-skincare';

        modalContentPlaceholder.innerHTML = `
            <div class="modal-art-box">
                <div class="product-art" style="transform: scale(1.3);">
                    <div class="${artClass}"></div>
                </div>
            </div>
            <div class="modal-info-box">
                <span class="med-cat ${badgeClass}">${med.category.toUpperCase()}</span>
                <h2>${med.name}</h2>
                <div class="price-tag">$${med.price.toFixed(2)}</div>
                
                <div class="modal-section-title">Description</div>
                <p>${med.description}</p>

                <div class="modal-section-title">Indication / Uses</div>
                <p>${med.uses}</p>

                <div class="modal-section-title">Dosage Guidelines</div>
                <p>${med.dosage}</p>

                <div class="modal-section-title">Side Effects</div>
                <p>${med.sideEffects}</p>

                <div class="modal-section-title">Precautions</div>
                <p style="color: var(--accent-rose); font-weight: 500;">${med.precautions}</p>

                <div class="modal-actions">
                    <button class="btn btn-primary" id="btn-modal-add-cart" data-id="${med.id}">Add to Shopping Cart</button>
                </div>
            </div>
        `;

        detailModalBackdrop.style.display = 'flex';

        // Add click listener inside modal
        document.getElementById('btn-modal-add-cart').addEventListener('click', () => {
            addToCart(med.id);
            closeDetailModal();
        });
    }

    function closeDetailModal() {
        detailModalBackdrop.style.display = 'none';
    }

    modalCloseBtn.addEventListener('click', closeDetailModal);
    detailModalBackdrop.addEventListener('click', (e) => {
        if (e.target === detailModalBackdrop) closeDetailModal();
    });

    // 8. CART DRAWER OPERATIONS
    cartToggle.addEventListener('click', () => {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
        renderCart();
    });

    const closeCart = () => {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
    };

    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    btnCartShopNow.addEventListener('click', () => {
        closeCart();
        document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    });

    function addToCart(id) {
        const med = medicines.find(m => m.id === id);
        if (!med) return;

        const existing = cart.find(item => item.product.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ product: med, quantity: 1 });
        }

        updateCartCount();
        renderCart();
        
        // Show interactive cart slider drawer immediately on add to cart
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountBadge.textContent = totalItems;
        
        if (totalItems > 0) {
            cartCountBadge.style.display = 'flex';
        } else {
            cartCountBadge.style.display = 'none';
        }
    }

    function renderCart() {
        cartItemsList.innerHTML = '';
        
        if (cart.length === 0) {
            cartEmptyState.style.display = 'flex';
            cartItemsList.style.display = 'none';
            cartSummary.style.display = 'none';
            return;
        }

        cartEmptyState.style.display = 'none';
        cartItemsList.style.display = 'flex';
        cartSummary.style.display = 'block';

        cart.forEach(item => {
            const row = document.createElement('div');
            row.className = 'cart-item';

            let artClass = '';
            if (item.product.artType === 'pill-cap') artClass = 'art-pill-cap';
            else if (item.product.artType === 'pill-wellness') artClass = 'art-pill-wellness';
            else if (item.product.artType === 'skincare') artClass = 'art-skincare';

            row.innerHTML = `
                <div class="cart-item-image">
                    <div class="product-art" style="transform: scale(0.6);">
                        <div class="${artClass}"></div>
                    </div>
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.product.name}</div>
                    <div class="cart-item-cat">${item.product.category.toUpperCase()}</div>
                    <div class="cart-item-actions">
                        <div class="qty-counter">
                            <button class="qty-btn btn-minus" data-id="${item.product.id}">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn btn-plus" data-id="${item.product.id}">+</button>
                        </div>
                        <button class="cart-item-remove" data-id="${item.product.id}" aria-label="Remove Item">
                            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        </button>
                    </div>
                </div>
                <div class="cart-item-price">$${(item.product.price * item.quantity).toFixed(2)}</div>
            `;

            cartItemsList.appendChild(row);
        });

        // Register handlers for buttons in cart
        cartItemsList.querySelectorAll('.btn-minus').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                changeQty(id, -1);
            });
        });

        cartItemsList.querySelectorAll('.btn-plus').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                changeQty(id, 1);
            });
        });

        cartItemsList.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                removeFromCart(id);
            });
        });

        calculateTotals();
    }

    function changeQty(id, delta) {
        const item = cart.find(item => item.product.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                updateCartCount();
                renderCart();
            }
        }
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.product.id !== id);
        updateCartCount();
        renderCart();
    }

    function calculateTotals() {
        const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;

        // Rule: free delivery above $50 or via promo
        let deliveryFee = 5.00;
        if (subtotal >= 50.00 || (promoApplied && promoCodeInput.value.toUpperCase().trim() === 'AURAFREE')) {
            deliveryFee = 0.00;
            summaryDelivery.textContent = "$0.00 (Free)";
        } else {
            summaryDelivery.textContent = "$5.00";
        }

        let discount = 0.00;
        if (promoApplied) {
            discount = 5.00; // flat $5 discount
            promoDiscountRow.style.display = 'flex';
            summaryDiscount.textContent = `-$${discount.toFixed(2)}`;
        } else {
            promoDiscountRow.style.display = 'none';
        }

        const total = Math.max(0, subtotal + deliveryFee - discount);
        summaryTotal.textContent = `$${total.toFixed(2)}`;
    }

    applyPromoBtn.addEventListener('click', () => {
        const code = promoCodeInput.value.trim().toUpperCase();
        if (code === promoCodeText) {
            promoApplied = true;
            calculateTotals();
            alert("Promo Code Applied! Enjoy free shipping and $5.00 discount.");
        } else {
            promoApplied = false;
            calculateTotals();
            alert("Invalid promo code. Try 'AURAFREE'.");
        }
    });

    // Checkout Proceed
    btnCheckout.addEventListener('click', () => {
        if (cart.length === 0) return;
        
        // Simulating loading checkout
        btnCheckout.disabled = true;
        btnCheckout.textContent = "Processing Payment...";
        
        setTimeout(() => {
            // Open Checkout Success Modal
            const randomId = "RX-" + Math.floor(10000 + Math.random() * 90000) + "-AP";
            checkoutOrderId.textContent = randomId;
            
            // Clear cart
            cart = [];
            promoApplied = false;
            promoCodeInput.value = '';
            updateCartCount();
            closeCart();
            
            successModalBackdrop.style.display = 'flex';
            
            btnCheckout.disabled = false;
            btnCheckout.textContent = "Proceed to Checkout";
        }, 1500);
    });

    successDoneBtn.addEventListener('click', () => {
        successModalBackdrop.style.display = 'none';
    });

    // Link "Upload Rx" buttons
    document.querySelectorAll('.prescription-shortcut').forEach(el => {
        el.addEventListener('click', () => {
            document.getElementById('prescription').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 9. PRESCRIPTION SCANNER SIMULATION
    dropZone.addEventListener('click', () => {
        fileInput.click();
    });

    // Drag-over styling
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
            handleUploadedFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleUploadedFile(e.target.files[0]);
        }
    });

    function handleUploadedFile(file) {
        // Toggle view from upload prompts to scanning layout
        dropZoneContent.style.display = 'none';
        scannerContainer.style.display = 'flex';
        
        scannerFilename.textContent = file.name;
        scannerFilesize.textContent = (file.size / (1024 * 1024)).toFixed(2) + " MB";

        // Reset steps UI
        stepUpload.className = "scan-step active";
        stepOcr.className = "scan-step";
        stepVerify.className = "scan-step";

        // Trigger step-by-step scanner simulator ticks
        setTimeout(() => {
            stepUpload.className = "scan-step completed";
            stepOcr.className = "scan-step active";
            
            setTimeout(() => {
                stepOcr.className = "scan-step completed";
                stepVerify.className = "scan-step active";
                
                setTimeout(() => {
                    stepVerify.className = "scan-step completed";
                    showScannerResults();
                }, 1500);
            }, 1800);
        }, 1200);
    }

    function showScannerResults() {
        // Hide scanner, show complete screen
        scannerContainer.style.display = 'none';
        scanComplete.style.display = 'block';

        // Select 2 random prescription medicines from database to simulate scanner match
        const prescriptionMeds = medicines.filter(m => m.category === 'prescription');
        
        // Shuffle and choose first 2
        const shuffled = prescriptionMeds.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 2);

        scannedItemsTable.innerHTML = '';
        selected.forEach(med => {
            const row = document.createElement('div');
            row.className = 'scanned-item-row';
            row.innerHTML = `
                <label class="scanned-item-checkbox">
                    <input type="checkbox" checked value="${med.id}">
                    <span>${med.name} (Rx Verified)</span>
                </label>
                <span class="scanned-item-price">$${med.price.toFixed(2)}</span>
            `;
            scannedItemsTable.appendChild(row);
        });
    }

    btnAddScannedToCart.addEventListener('click', () => {
        const checkboxes = scannedItemsTable.querySelectorAll('input[type="checkbox"]:checked');
        let addedCount = 0;
        
        checkboxes.forEach(cb => {
            const id = parseInt(cb.value);
            addToCart(id);
            addedCount++;
        });

        if (addedCount > 0) {
            alert(`${addedCount} verified prescription medicine(s) added to cart.`);
            resetScanner();
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
        } else {
            alert("No items selected.");
        }
    });

    btnResetScan.addEventListener('click', resetScanner);

    function resetScanner() {
        scanComplete.style.display = 'none';
        scannerContainer.style.display = 'none';
        dropZoneContent.style.display = 'block';
        fileInput.value = '';
    }

    // 10. CLINICAL CONSULTATION INTERFACE
    specialistCards.forEach(card => {
        card.addEventListener('click', () => {
            specialistCards.forEach(c => c.classList.remove('active-card'));
            card.classList.add('active-card');
            
            const docId = card.getAttribute('data-doc');
            activeDocId = docId;
            
            // Update console UI with doc info
            const doc = doctors[docId];
            consoleDocName.textContent = doc.name;
            consoleDocStatus.textContent = doc.status;
            consoleDocInitials.textContent = doc.initials;

            // Re-render chat
            renderDoctorChat(doc);
        });
    });

    function renderDoctorChat(doc) {
        consoleChatHistory.innerHTML = '';
        doc.chatHistory.forEach(msg => {
            const container = document.createElement('div');
            container.className = `chat-message ${msg.sender === 'doctor' ? 'received' : 'sent'}`;
            container.innerHTML = `
                <div class="message-bubble">${msg.text}</div>
                <span class="message-time">${msg.time}</span>
            `;
            consoleChatHistory.appendChild(container);
        });
        consoleChatHistory.scrollTop = consoleChatHistory.scrollHeight;
    }

    // Initialize doctor chat view
    renderDoctorChat(doctors[activeDocId]);

    // Handle Clinical Console Tab switching
    consoleTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            consoleTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tabId = btn.getAttribute('data-tab');
            if (tabId === 'chat-mock') {
                tabChatMock.style.display = 'flex';
                tabAppointmentForm.style.display = 'none';
                consoleChatHistory.scrollTop = consoleChatHistory.scrollHeight;
            } else {
                tabChatMock.style.display = 'none';
                tabAppointmentForm.style.display = 'block';
            }
        });
    });

    // Send doctor chat message
    function sendDocMessage() {
        const text = consoleChatInput.value.trim();
        if (text === '') return;

        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
        
        // Add user message
        const doc = doctors[activeDocId];
        doc.chatHistory.push({ sender: 'user', text: text, time: timeStr });
        renderDoctorChat(doc);
        consoleChatInput.value = '';

        // Simulate doctor writing response
        setTimeout(() => {
            let responseText = doc.defaultResponse;
            const textLower = text.toLowerCase();

            // Find matching response based on keywords
            for (const item of doc.responses) {
                const matches = item.keywords.some(keyword => textLower.includes(keyword));
                if (matches) {
                    responseText = item.text;
                    break;
                }
            }

            const docTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
            doc.chatHistory.push({ sender: 'doctor', text: responseText, time: docTime });
            renderDoctorChat(doc);
        }, 1200);
    }

    consoleChatSend.addEventListener('click', sendDocMessage);
    consoleChatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendDocMessage();
    });

    // Schedule call form submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('booking-name').value;
        const date = document.getElementById('booking-date').value;
        const time = document.getElementById('booking-time').value;

        alert(`Appointment Requested!\n\nName: ${name}\nSpecialist: ${doctors[activeDocId].name}\nDate: ${date}\nTime: ${time}\n\nOur clinical coordinators will email you a secure telehealth link within 15 minutes.`);
        bookingForm.reset();
    });

    // Setup Doctor button link in Hero card
    document.querySelector('.consult-now-btn').addEventListener('click', () => {
        document.getElementById('consultation').scrollIntoView({ behavior: 'smooth' });
    });

    // 11. AURABOT FLOATING CHAT WIDGET
    aurabotToggle.addEventListener('click', () => {
        const isOpen = aurabotConsole.style.display === 'flex';
        if (isOpen) {
            aurabotConsole.style.display = 'none';
            aurabotToggle.querySelector('.chat-open-icon').style.display = 'block';
            aurabotToggle.querySelector('.chat-close-icon').style.display = 'none';
        } else {
            aurabotConsole.style.display = 'flex';
            aurabotToggle.querySelector('.chat-open-icon').style.display = 'none';
            aurabotToggle.querySelector('.chat-close-icon').style.display = 'block';
            
            // Remove notification dot
            const dot = aurabotToggle.querySelector('.chat-badge-dot');
            if (dot) dot.remove();

            aurabotMessagesBox.scrollTop = aurabotMessagesBox.scrollHeight;
        }
    });

    aurabotClose.addEventListener('click', () => {
        aurabotConsole.style.display = 'none';
        aurabotToggle.querySelector('.chat-open-icon').style.display = 'block';
        aurabotToggle.querySelector('.chat-close-icon').style.display = 'none';
    });

    function addBotMessage(sender, text) {
        const row = document.createElement('div');
        row.className = `bot-msg ${sender === 'bot' ? 'received' : 'sent'}`;
        row.innerHTML = `<div class="msg-bubble">${text}</div>`;
        aurabotMessagesBox.appendChild(row);
        aurabotMessagesBox.scrollTop = aurabotMessagesBox.scrollHeight;
    }

    function handleBotQuery(query) {
        addBotMessage('user', query);
        
        setTimeout(() => {
            const qLower = query.toLowerCase();
            let botText = "";

            if (qLower.includes("cold") || qLower.includes("flu") || qLower.includes("headache")) {
                botText = "For cold & flu, I suggest staying hydrated and rested. For body aches and fever, **Paracetamol 500mg** is highly recommended. To speed up recovery, take **Vitamin C + Zinc** daily. Would you like me to add Paracetamol to your cart?";
            } else if (qLower.includes("prescription") || qLower.includes("rx")) {
                botText = "Prescription medicines (marked with 'Rx') require a valid doctor's note. You can upload a photo of your paper prescription right in the **Rx Scanner** section! Our scanner will analyze the items and add verified medicines directly to your cart.";
            } else if (qLower.includes("upload")) {
                botText = "To upload your prescription: Scroll to the **Rx Scanner** section, click inside the dashed rectangle, select your JPG, PNG, or PDF file, and wait for the scanner line to complete matching!";
            } else if (qLower.includes("vitamin c")) {
                botText = "Yes! We stock **Vitamin C 1000mg + Zinc** effervescent tablets for $14.50. It's a fantastic daily booster for your immune defense. I can add it to your cart, or you can find it under 'Wellness' in the Medicine Catalog.";
            } else {
                botText = "I see! As a virtual helper, I can recommend daily wellness supplements or guide you to upload your prescriptions. For serious clinical questions, please chat with our active doctors (Dr. Sarah Mitchell or Dr. Reynolds) in the **Clinical Specialists** section below.";
            }

            addBotMessage('bot', botText);
        }, 800);
    }

    aurabotSendBtn.addEventListener('click', () => {
        const text = aurabotInput.value.trim();
        if (text === '') return;
        handleBotQuery(text);
        aurabotInput.value = '';
    });

    aurabotInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const text = aurabotInput.value.trim();
            if (text === '') return;
            handleBotQuery(text);
            aurabotInput.value = '';
        }
    });

    // Suggestion tags in chatbot
    botSuggestions.querySelectorAll('.suggestion-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            const query = tag.getAttribute('data-query');
            handleBotQuery(query);
        });
    });
});
