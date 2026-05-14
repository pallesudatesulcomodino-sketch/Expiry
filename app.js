(() => {
  "use strict";

  const STORAGE_KEY = "expiry_app_state_v1";
  const DAY_MS = 24 * 60 * 60 * 1000;
  const ONBOARDING_STEPS = 5;
  // Replace with your own Stripe Payment Link when moving to production.
  const STRIPE_PAYMENT_LINK = "https://buy.stripe.com/test_eVa5nPg1j1wmfXq5kr";

  const CATEGORIES = [
    {
      id: "vegetable",
      icon: "\u{1F96C}",
      color: "#35b56a",
      label: { it: "Verdura", en: "Vegetables" },
      tokens: ["verdura", "vegetable", "broccoli", "spinach", "carrot", "zucchini", "pomodoro", "tomato", "cetriolo", "salad"]
    },
    {
      id: "fruit",
      icon: "\u{1F34E}",
      color: "#ff5f5f",
      label: { it: "Frutta", en: "Fruits" },
      tokens: ["frutta", "fruit", "apple", "banana", "orange", "mela", "pera", "pear", "kiwi", "berry"]
    },
    {
      id: "meat",
      icon: "\u{1F969}",
      color: "#d86e62",
      label: { it: "Carne", en: "Meat" },
      tokens: ["carne", "meat", "chicken", "pollo", "beef", "manzo", "turkey", "tacchino", "ham", "prosciutto"]
    },
    {
      id: "dairy",
      icon: "\u{1F95B}",
      color: "#7f9df9",
      label: { it: "Latticini", en: "Dairy" },
      tokens: ["latticini", "dairy", "latte", "milk", "cheese", "formaggio", "yogurt", "burro", "butter", "mozzarella"]
    },
    {
      id: "frozen",
      icon: "\u{1F9CA}",
      color: "#35a4d7",
      label: { it: "Surgelati", en: "Frozen" },
      tokens: ["surgelati", "frozen", "peas", "piselli", "pizza", "fish", "pesce", "gelato"]
    },
    {
      id: "drinks",
      icon: "\u{1F964}",
      color: "#38c1c9",
      label: { it: "Bevande", en: "Drinks" },
      tokens: ["bevande", "drinks", "water", "acqua", "juice", "succo", "cola", "tea", "latte"]
    },
    {
      id: "snacks",
      icon: "\u{1F36B}",
      color: "#ff9f0a",
      label: { it: "Snack", en: "Snacks" },
      tokens: ["snack", "chips", "cracker", "cookie", "biscotti", "cioccolato", "chocolate", "bar"]
    },
    {
      id: "other",
      icon: "\u{1F4E6}",
      color: "#a58bc6",
      label: { it: "Altro", en: "Other" },
      tokens: ["other", "altro", "misc", "various", "mixed"]
    }
  ];

  // You can replace these image files inside assets/recipes with your own photos.
  const RECIPE_TEMPLATES = [
    {
      id: "r1",
      category: "quick",
      title: { it: "Pasta Cremosa del Frigo", en: "Creamy Fridge Pasta" },
      needs: ["pasta", "cheese", "latte", "tomato", "pomodoro"],
      image: "assets/recipes/pasta-creamy.jpg",
      time: 18,
      difficulty: "easy"
    },
    {
      id: "r2",
      category: "healthy",
      title: { it: "Bowl Verde Energetica", en: "Green Power Bowl" },
      needs: ["verdura", "spinach", "salad", "broccoli", "fruit"],
      image: "assets/recipes/green-bowl.jpg",
      time: 14,
      difficulty: "easy"
    },
    {
      id: "r3",
      category: "comfort",
      title: { it: "Gratin di Pollo e Verdure", en: "Chicken Veggie Gratin" },
      needs: ["pollo", "chicken", "vegetable", "cheese", "mozzarella"],
      image: "assets/recipes/chicken-gratin.jpg",
      time: 32,
      difficulty: "medium"
    },
    {
      id: "r4",
      category: "budget",
      title: { it: "Frittata Anti-Spreco", en: "Zero-Waste Omelette" },
      needs: ["egg", "uovo", "verdura", "cheese", "formaggio"],
      image: "assets/recipes/omelette.jpg",
      time: 12,
      difficulty: "easy"
    },
    {
      id: "r5",
      category: "quick",
      title: { it: "Toast Gourmet al Formaggio", en: "Cheesy Gourmet Toast" },
      needs: ["cheese", "formaggio", "ham", "prosciutto", "tomato"],
      image: "assets/recipes/toast.jpg",
      time: 10,
      difficulty: "easy"
    },
    {
      id: "r6",
      category: "healthy",
      title: { it: "Insalata Frutta e Yogurt", en: "Fruit Yogurt Salad" },
      needs: ["fruit", "frutta", "yogurt", "latte", "kiwi"],
      image: "assets/recipes/fruit-salad.jpg",
      time: 9,
      difficulty: "easy"
    },
    {
      id: "r7",
      category: "comfort",
      title: { it: "Polpette Veloci al Forno", en: "Quick Oven Meatballs" },
      needs: ["meat", "carne", "tomato", "cheese", "onion", "cipolla"],
      image: "assets/recipes/meatballs.jpg",
      time: 28,
      difficulty: "medium"
    },
    {
      id: "r8",
      category: "budget",
      title: { it: "Riso Saltato Smart", en: "Smart Fried Rice" },
      needs: ["rice", "riso", "vegetable", "pollo", "egg", "uovo"],
      image: "assets/recipes/fried-rice.jpg",
      time: 20,
      difficulty: "medium"
    },
    {
      id: "r9",
      category: "healthy",
      title: { it: "Wrap Proteico Fresco", en: "Fresh Protein Wrap" },
      needs: ["chicken", "pollo", "salad", "yogurt", "tomato"],
      image: "assets/recipes/wrap.jpg",
      time: 16,
      difficulty: "easy"
    },
    {
      id: "r10",
      category: "comfort",
      title: { it: "Mini Lasagna Veloce", en: "Speed Mini Lasagna" },
      needs: ["pasta", "cheese", "meat", "tomato", "latte"],
      image: "assets/recipes/lasagna.jpg",
      time: 34,
      difficulty: "hard"
    }
  ];

  const TRANSLATIONS = {
    it: {
      app: { name: "Expiry" },
      header: {
        greeting: "Ciao {name}",
        fallbackName: "Chef"
      },
      common: {
        yes: "Si",
        no: "No",
        back: "Indietro",
        next: "Avanti",
        finish: "Fine",
        save: "Salva",
        edit: "Modifica",
        delete: "Elimina",
        consume: "Consuma",
        cook: "Cucina",
        saved: "Salvata",
        sync: "Sync"
      },
      nav: {
        dashboard: "Dashboard",
        fridge: "Frigo",
        recipes: "Ricette",
        shopping: "Spesa",
        stats: "Statistiche",
        settings: "Impostazioni"
      },
      onboarding: {
        welcomeTitle: "Benvenuto su Expiry",
        welcomeSubtitle: "Configura il tuo frigo smart in meno di un minuto.",
        nameQuestion: "Come ti chiami?",
        householdQuestion: "Quante persone vivono con te?",
        notifyQuestion: "Vuoi attivare le notifiche?",
        themeQuestion: "Preferisci modalita chiara o scura?",
        langQuestion: "Lingua: Italiano / English"
      },
      dashboard: {
        totalProducts: "Prodotti totali",
        expiringSoon: "In scadenza",
        expired: "Scaduti",
        wasteRate: "Spreco",
        consumeToday: "Da consumare oggi",
        consumeNone: "Nessun prodotto urgente oggi.",
        quickOverview: "Panoramica veloce",
        quickTips: "Suggerimenti rapidi",
        tipExpired: "Rimuovi i prodotti scaduti e rigenera la lista spesa.",
        tipExpiring: "Hai prodotti in scadenza: prova una ricetta suggerita.",
        tipEmptyShopping: "La tua lista e vuota: genera la spesa automatica.",
        tipEnableNotif: "Attiva le notifiche smart per non dimenticare nulla."
      },
      actions: {
        viewFridge: "Apri frigo"
      },
      fridge: {
        searchPlaceholder: "Cerca alimenti...",
        emptyTitle: "Il tuo frigo e vuoto.",
        emptySubtitle: "Tocca + per aggiungere il primo prodotto.",
        addProduct: "Aggiungi prodotto",
        editProduct: "Modifica prodotto",
        productName: "Nome prodotto",
        category: "Categoria",
        quantity: "Quantita",
        expiryDate: "Data di scadenza",
        allCategories: "Tutte le categorie",
        sortExpirySoon: "Scadenza piu vicina",
        sortExpiryLate: "Scadenza piu lontana",
        sortName: "Nome A-Z",
        sortQuantity: "Quantita maggiore"
      },
      recipes: {
        from: "Ricette consigliate da:",
        generate: "Genera",
        noRecipes: "Aggiungi ingredienti nel frigo per vedere ricette migliori.",
        allCategories: "Tutte le ricette",
        quick: "Veloci",
        healthy: "Healthy",
        comfort: "Comfort food",
        budget: "Budget",
        time: "{min} min",
        ingredients: "Ingredienti usati",
        difficulty: {
          easy: "Facile",
          medium: "Media",
          hard: "Difficile"
        }
      },
      shopping: {
        inputPlaceholder: "Aggiungi elemento...",
        add: "Aggiungi",
        generate: "Genera dal frigo",
        emptyTitle: "Nessun elemento in lista.",
        emptySubtitle: "Aggiungi manualmente o genera automaticamente.",
        allCategories: "Categoria"
      },
      stats: {
        consumed: "Prodotti consumati",
        discarded: "Prodotti buttati",
        savedMoney: "Risparmio stimato",
        wasteAvoided: "Spreco evitato",
        weeklyRecap: "Recap settimanale",
        mostWastedPrefix: "Categoria piu sprecata",
        none: "Nessuna"
      },
      settings: {
        profile: "Profilo",
        language: "Lingua",
        theme: "Tema",
        light: "Chiara",
        dark: "Scura",
        darkMode: "Modalita scura",
        notifications: "Notifiche",
        enableNotifications: "Attiva notifiche smart",
        dataTools: "Strumenti dati",
        reopenOnboarding: "Riapri onboarding",
        resetData: "Reset dati",
        resetConfirm: "Vuoi davvero cancellare tutti i dati?"
      },


      premium: {
        title: "Premium - EUR 3,99/mese",
        f1: "Scansione scontrini AI",
        f2: "Riconoscimento prodotti via foto",
        f3: "Sincronizzazione famiglia",
        f4: "Meal planning settimanale",
        f5: "Statistiche avanzate",
        f6: "Notifiche smart AI",
        cta: "Abbonati con Stripe",
        confirmPayment: "Ho completato il pagamento",
        inactive: "Premium non attivo",
        active: "Premium attivo",
        activeSince: "Premium attivo dal {date}",
        note: "Dopo il pagamento Stripe, tocca \"Ho completato il pagamento\" per attivare Premium su questo dispositivo."
      },
      time: {
        today: "Scade oggi",
        tomorrow: "Scade domani",
        inDays: "Scade tra {count} gg",
        daysAgo: "Scaduto da {count} gg"
      },
      week: ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
      messages: {
        requiredName: "Inserisci un nome.",
        invalidHousehold: "Inserisci un numero valido.",
        missingExpiry: "Seleziona una data di scadenza.",
        welcome: "Setup completato. Benvenuto {name}!",
        itemAdded: "Prodotto aggiunto.",
        itemUpdated: "Prodotto aggiornato.",
        itemConsumed: "Prodotto consumato.",
        itemDeleted: "Prodotto eliminato.",
        shoppingAdded: "Elemento aggiunto alla lista.",
        shoppingGenerated: "Lista spesa generata.",
        shoppingChecked: "Elemento completato.",
        recipeSaved: "Ricetta salvata.",
        recipeUnsaved: "Ricetta rimossa dai salvati.",
        recipeCooking: "Modalita cucina attivata.",
        notificationsEnabled: "Notifiche smart attivate.",
        notificationsDisabled: "Notifiche smart disattivate.",
        notificationsDenied: "Permesso notifiche negato. Useremo solo toast.",
        syncing: "Sincronizzazione in corso...",
        synced: "Sync simulata completata.",
        resetDone: "Dati azzerati.",
        onboardingReopen: "Onboarding riaperto.",
        premiumCheckoutOpening: "Apertura checkout Stripe...",
        premiumActivated: "Abbonamento Premium attivato.",
        premiumAlreadyActive: "Premium gia attivo su questo dispositivo.",
        premiumNeedCheckout: "Prima apri Stripe e completa il pagamento.",
        premiumPending: "Pagamento avviato. Completa Stripe e poi conferma.",
        expiresTodayAlert: "{name} scade oggi.",
        expiresTomorrowAlert: "{name} scade domani.",
        expiredAlert: "{name} e gia scaduto.",
        shoppingReminder: "Hai elementi in lista spesa da completare."
      }
    },
    en: {
      app: { name: "Expiry" },
      header: {
        greeting: "Hi {name}",
        fallbackName: "Chef"
      },
      common: {
        yes: "Yes",
        no: "No",
        back: "Back",
        next: "Next",
        finish: "Finish",
        save: "Save",
        edit: "Edit",
        delete: "Delete",
        consume: "Consume",
        cook: "Cook",
        saved: "Saved",
        sync: "Sync"
      },
      nav: {
        dashboard: "Dashboard",
        fridge: "Fridge",
        recipes: "Recipes",
        shopping: "Shopping",
        stats: "Stats",
        settings: "Settings"
      },
      onboarding: {
        welcomeTitle: "Welcome to Expiry",
        welcomeSubtitle: "Set up your smart fridge in less than a minute.",
        nameQuestion: "What is your name?",
        householdQuestion: "How many people live with you?",
        notifyQuestion: "Do you want to enable notifications?",
        themeQuestion: "Do you prefer light or dark mode?",
        langQuestion: "Language: Italian / English"
      },
      dashboard: {
        totalProducts: "Total products",
        expiringSoon: "Expiring soon",
        expired: "Expired",
        wasteRate: "Waste rate",
        consumeToday: "Consume today",
        consumeNone: "No urgent products today.",
        quickOverview: "Quick overview",
        quickTips: "Quick suggestions",
        tipExpired: "Remove expired products and regenerate shopping.",
        tipExpiring: "You have products expiring soon. Try a suggested recipe.",
        tipEmptyShopping: "Your list is empty. Generate shopping automatically.",
        tipEnableNotif: "Enable smart notifications to stay ahead."
      },
      actions: {
        viewFridge: "Open fridge"
      },
      fridge: {
        searchPlaceholder: "Search products...",
        emptyTitle: "Your fridge is empty.",
        emptySubtitle: "Tap + to add your first product.",
        addProduct: "Add product",
        editProduct: "Edit product",
        productName: "Product name",
        category: "Category",
        quantity: "Quantity",
        expiryDate: "Expiry date",
        allCategories: "All categories",
        sortExpirySoon: "Closest expiry",
        sortExpiryLate: "Farthest expiry",
        sortName: "Name A-Z",
        sortQuantity: "Highest quantity"
      },
      recipes: {
        from: "Recommended recipes from:",
        generate: "Generate",
        noRecipes: "Add ingredients in fridge to get better recipe matches.",
        allCategories: "All recipes",
        quick: "Quick",
        healthy: "Healthy",
        comfort: "Comfort food",
        budget: "Budget",
        time: "{min} min",
        ingredients: "Ingredients used",
        difficulty: {
          easy: "Easy",
          medium: "Medium",
          hard: "Hard"
        }
      },
      shopping: {
        inputPlaceholder: "Add item...",
        add: "Add",
        generate: "Generate from fridge",
        emptyTitle: "No items in your list.",
        emptySubtitle: "Add manually or auto-generate.",
        allCategories: "Category"
      },
      stats: {
        consumed: "Consumed products",
        discarded: "Discarded products",
        savedMoney: "Estimated saved money",
        wasteAvoided: "Waste avoided",
        weeklyRecap: "Weekly recap",
        mostWastedPrefix: "Most wasted category",
        none: "None"
      },
      settings: {
        profile: "Profile",
        language: "Language",
        theme: "Theme",
        light: "Light",
        dark: "Dark",
        darkMode: "Dark mode",
        notifications: "Notifications",
        enableNotifications: "Enable smart notifications",
        dataTools: "Data tools",
        reopenOnboarding: "Reopen onboarding",
        resetData: "Reset data",
        resetConfirm: "Do you really want to remove all data?"
      },
      premium: {
        title: "Premium - EUR 3.99/month",
        f1: "AI receipt scanning",
        f2: "Product recognition via photo",
        f3: "Family sync",
        f4: "Weekly meal planning",
        f5: "Advanced analytics",
        f6: "AI smart notifications",
        cta: "Subscribe with Stripe",
        confirmPayment: "I completed payment",
        inactive: "Premium not active",
        active: "Premium active",
        activeSince: "Premium active since {date}",
        note: "After Stripe payment, tap \"I completed payment\" to activate Premium on this device."
      },
      time: {
        today: "Expires today",
        tomorrow: "Expires tomorrow",
        inDays: "Expires in {count}d",
        daysAgo: "Expired {count}d ago"
      },
      week: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      messages: {
        requiredName: "Please enter a name.",
        invalidHousehold: "Please enter a valid number.",
        missingExpiry: "Please select an expiry date.",
        welcome: "Setup complete. Welcome {name}!",
        itemAdded: "Product added.",
        itemUpdated: "Product updated.",
        itemConsumed: "Product consumed.",
        itemDeleted: "Product deleted.",
        shoppingAdded: "Item added to shopping list.",
        shoppingGenerated: "Shopping list generated.",
        shoppingChecked: "Item completed.",
        recipeSaved: "Recipe saved.",
        recipeUnsaved: "Recipe removed from saved.",
        recipeCooking: "Cooking mode started.",
        notificationsEnabled: "Smart notifications enabled.",
        notificationsDisabled: "Smart notifications disabled.",
        notificationsDenied: "Notification permission denied. Toast fallback active.",
        syncing: "Sync in progress...",
        synced: "Fake sync completed.",
        resetDone: "Data reset completed.",
        onboardingReopen: "Onboarding reopened.",
        premiumCheckoutOpening: "Opening Stripe checkout...",
        premiumActivated: "Premium subscription activated.",
        premiumAlreadyActive: "Premium is already active on this device.",
        premiumNeedCheckout: "Open Stripe and complete payment first.",
        premiumPending: "Payment started. Complete Stripe, then confirm.",
        expiresTodayAlert: "{name} expires today.",
        expiresTomorrowAlert: "{name} expires tomorrow.",
        expiredAlert: "{name} is already expired.",
        shoppingReminder: "You still have pending shopping items."
      }
    }
  };

  const refs = {
    appShell: byId("appShell"),
    loadingScreen: byId("loadingScreen"),
    onboarding: byId("onboarding"),
    onboardingProgress: byId("onboardingProgress"),
    onboardingForm: byId("onboardingForm"),
    onboardingPrev: byId("onboardingPrev"),
    onboardingNext: byId("onboardingNext"),
    obName: byId("obName"),
    obHousehold: byId("obHousehold"),
    obNotifyChoices: byId("obNotifyChoices"),
    obThemeChoices: byId("obThemeChoices"),
    obLangChoices: byId("obLangChoices"),
    viewTitle: byId("viewTitle"),
    headerKicker: byId("headerKicker"),
    syncBtn: byId("syncBtn"),
    mainViews: byId("mainViews"),
    navBtns: document.querySelectorAll(".nav-btn"),
    views: document.querySelectorAll(".view"),
    addItemFab: byId("addItemFab"),
    itemModal: byId("itemModal"),
    itemForm: byId("itemForm"),
    itemId: byId("itemId"),
    itemName: byId("itemName"),
    itemCategory: byId("itemCategory"),
    itemQuantity: byId("itemQuantity"),
    itemExpiry: byId("itemExpiry"),
    itemModalTitle: byId("itemModalTitle"),
    totalProducts: byId("totalProducts"),
    expiringSoon: byId("expiringSoon"),
    expiredProducts: byId("expiredProducts"),
    wasteRate: byId("wasteRate"),
    consumeTodayText: byId("consumeTodayText"),
    wasteDonut: byId("wasteDonut"),
    donutText: byId("donutText"),
    categoryBars: byId("categoryBars"),
    quickTips: byId("quickTips"),
    fridgeSearch: byId("fridgeSearch"),
    fridgeCategoryFilter: byId("fridgeCategoryFilter"),
    fridgeSort: byId("fridgeSort"),
    fridgeList: byId("fridgeList"),
    fridgeEmpty: byId("fridgeEmpty"),
    recipeFilter: byId("recipeFilter"),
    generateRecipesBtn: byId("generateRecipesBtn"),
    recipesGrid: byId("recipesGrid"),
    shoppingInput: byId("shoppingInput"),
    shoppingCategory: byId("shoppingCategory"),
    addShoppingBtn: byId("addShoppingBtn"),
    generateShoppingBtn: byId("generateShoppingBtn"),
    shoppingList: byId("shoppingList"),
    shoppingEmpty: byId("shoppingEmpty"),
    statConsumed: byId("statConsumed"),
    statDiscarded: byId("statDiscarded"),
    statMoneySaved: byId("statMoneySaved"),
    statWasteAvoided: byId("statWasteAvoided"),
    weeklyBars: byId("weeklyBars"),
    worstCategoryLabel: byId("worstCategoryLabel"),
    profileSummary: byId("profileSummary"),
    settingsLang: byId("settingsLang"),
    themeToggle: byId("themeToggle"),
    notificationToggle: byId("notificationToggle"),
    reopenOnboardingBtn: byId("reopenOnboardingBtn"),
    resetBtn: byId("resetBtn"),
    upgradeBtn: byId("upgradeBtn"),
    confirmPremiumBtn: byId("confirmPremiumBtn"),
    premiumStatus: byId("premiumStatus"),
    toastRoot: byId("toastRoot")
  };

  let state = loadState();
  let currentView = "dashboard";
  let onboardingStep = 0;
  let onboardingDraft = {};
  let notificationTimer = null;
  let lastItemsHash = "";
  let dragShoppingId = null;
  const animatedValues = new Map();

  init();

  function init() {
    applyTheme(state.profile.theme, false);
    applyLanguage(state.profile.lang);
    populateDynamicOptions();
    bindEvents();
    checkStripeReturn();
    renderAll();
    showLoadingScreen();
    setupOnboardingDraft();

    if (!state.onboarded) {
      openOnboarding();
    } else {
      closeOnboarding();
    }

    startNotificationLoop();
  }

  function bindEvents() {
    refs.navBtns.forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.dataset.viewTarget));
    });

    document.addEventListener("click", (event) => {
      const actionGoFridge = event.target.closest("[data-action='goFridge']");
      if (actionGoFridge) {
        setView("fridge");
      }
    });

    refs.addItemFab.addEventListener("click", () => openItemModal());
    refs.syncBtn.addEventListener("click", triggerFakeSync);

    refs.onboardingPrev.addEventListener("click", () => {
      setOnboardingStep(Math.max(0, onboardingStep - 1));
    });
    refs.onboardingNext.addEventListener("click", handleOnboardingNext);

    bindChoiceGroup(refs.obNotifyChoices, (value) => {
      onboardingDraft.notifications = value === "true";
    });
    bindChoiceGroup(refs.obThemeChoices, (value) => {
      onboardingDraft.theme = value;
      applyTheme(value, true);
    });
    bindChoiceGroup(refs.obLangChoices, (value) => {
      onboardingDraft.lang = value;
      applyLanguage(value);
      renderAll();
      setOnboardingStep(onboardingStep);
    });

    refs.itemForm.addEventListener("submit", handleItemSubmit);
    refs.itemModal.addEventListener("click", (event) => {
      if (event.target.matches("[data-close-modal]")) closeItemModal();
    });

    refs.fridgeSearch.addEventListener("input", renderFridge);
    refs.fridgeCategoryFilter.addEventListener("change", renderFridge);
    refs.fridgeSort.addEventListener("change", renderFridge);
    refs.fridgeList.addEventListener("click", handleFridgeAction);

    refs.generateRecipesBtn.addEventListener("click", () => {
      lastItemsHash = "";
      renderRecipes();
      toast(t("recipes.generate"), "success");
    });
    refs.recipeFilter.addEventListener("change", renderRecipes);
    refs.recipesGrid.addEventListener("click", handleRecipeAction);

    refs.addShoppingBtn.addEventListener("click", addShoppingManual);
    refs.generateShoppingBtn.addEventListener("click", generateShoppingFromFridge);
    refs.shoppingInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        addShoppingManual();
      }
    });
    refs.shoppingList.addEventListener("click", handleShoppingAction);
    refs.shoppingList.addEventListener("dragstart", handleShoppingDragStart);
    refs.shoppingList.addEventListener("dragover", handleShoppingDragOver);
    refs.shoppingList.addEventListener("dragend", () => {
      dragShoppingId = null;
    });
    refs.shoppingList.addEventListener("pointerdown", handleShoppingTouchStart);
    refs.shoppingList.addEventListener("pointermove", handleShoppingTouchMove);
    refs.shoppingList.addEventListener("pointerup", () => {
      dragShoppingId = null;
    });

    refs.settingsLang.addEventListener("click", (event) => {
      const btn = event.target.closest(".choice-btn");
      if (!btn) return;
      state.profile.lang = btn.dataset.value;
      applyLanguage(state.profile.lang);
      populateDynamicOptions();
      saveState();
      renderAll();
    });

    refs.themeToggle.addEventListener("click", () => {
      state.profile.theme = state.profile.theme === "dark" ? "light" : "dark";
      applyTheme(state.profile.theme, true);
      saveState();
      renderAll();
    });

    refs.notificationToggle.addEventListener("click", async () => {
      state.profile.notifications = !state.profile.notifications;
      if (state.profile.notifications) {
        await ensureNotificationPermission();
        toast(t("messages.notificationsEnabled"), "success");
        runSmartNotifications();
      } else {
        toast(t("messages.notificationsDisabled"), "warning");
      }
      saveState();
      renderSettings();
    });

    refs.reopenOnboardingBtn.addEventListener("click", () => {
      setupOnboardingDraft();
      openOnboarding();
      toast(t("messages.onboardingReopen"), "success");
    });

    refs.resetBtn.addEventListener("click", resetAllData);
    refs.upgradeBtn.addEventListener("click", startPremiumCheckout);
    refs.confirmPremiumBtn.addEventListener("click", () => confirmPremiumActivation(true));

    document.addEventListener("click", createRippleEffect, true);
    window.addEventListener("focus", runSmartNotifications);
  }

  function renderAll() {
    localizeStaticText();
    populateDynamicOptions();
    setView(currentView, true);
    renderDashboard();
    renderFridge();
    renderRecipes();
    renderShopping();
    renderStats();
    renderSettings();
  }

  function setView(view, skipRenderTitle = false) {
    currentView = view;
    refs.views.forEach((section) => {
      section.classList.toggle("active", section.dataset.view === view);
    });
    refs.navBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.viewTarget === view);
    });
    refs.addItemFab.classList.toggle("hidden", view !== "fridge");
    if (!skipRenderTitle) {
      refs.viewTitle.textContent = t(`nav.${view}`);
    } else {
      refs.viewTitle.textContent = t(`nav.${currentView}`);
    }
  }

  function renderDashboard() {
    const items = state.items;
    const expiringSoon = items.filter((item) => {
      const left = daysUntil(item.expiry);
      return left >= 0 && left <= 2;
    }).length;
    const expired = items.filter((item) => daysUntil(item.expiry) < 0).length;
    const consumed = state.stats.consumed;
    const discarded = state.stats.discarded;
    const wasteRate = consumed + discarded > 0 ? Math.round((discarded / (consumed + discarded)) * 100) : 0;
    const todayItems = items.filter((item) => daysUntil(item.expiry) === 0);

    animateCounter(refs.totalProducts, items.length, (v) => String(v));
    animateCounter(refs.expiringSoon, expiringSoon, (v) => String(v));
    animateCounter(refs.expiredProducts, expired, (v) => String(v));
    animateCounter(refs.wasteRate, wasteRate, (v) => `${v}%`);

    refs.consumeTodayText.textContent = todayItems.length
      ? todayItems.slice(0, 3).map((item) => item.name).join(", ")
      : t("dashboard.consumeNone");

    refs.wasteDonut.style.background = `radial-gradient(circle at center, var(--surface-strong) 60%, transparent 62%), conic-gradient(var(--danger) ${wasteRate * 3.6}deg, rgba(148, 163, 184, 0.24) 0deg)`;
    refs.donutText.textContent = `${wasteRate}%`;

    renderCategoryBars();
    renderQuickTips(expiringSoon, expired);
  }

  function renderCategoryBars() {
    const counts = {};
    state.items.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + item.quantity;
    });

    const top = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    refs.categoryBars.innerHTML = "";
    if (!top.length) {
      const row = document.createElement("p");
      row.className = "empty-subtitle";
      row.textContent = t("fridge.emptySubtitle");
      refs.categoryBars.appendChild(row);
      return;
    }

    const max = top[0][1] || 1;
    top.forEach(([catId, value]) => {
      const row = document.createElement("div");
      row.className = "bar-row";
      row.innerHTML = `
        <span>${getCategoryById(catId).icon} ${categoryLabel(catId)}</span>
        <span class="bar-track"><span class="bar-fill" style="width: ${Math.max(8, (value / max) * 100)}%"></span></span>
        <strong>${value}</strong>
      `;
      refs.categoryBars.appendChild(row);
    });
  }

  function renderQuickTips(expiringSoon, expired) {
    const tips = [];
    if (expired > 0) tips.push(t("dashboard.tipExpired"));
    if (expiringSoon > 0) tips.push(t("dashboard.tipExpiring"));
    if (!state.shopping.some((item) => !item.done)) tips.push(t("dashboard.tipEmptyShopping"));
    if (!state.profile.notifications) tips.push(t("dashboard.tipEnableNotif"));
    if (!tips.length) tips.push(t("dashboard.consumeNone"));

    refs.quickTips.innerHTML = "";
    tips.slice(0, 4).forEach((tip) => {
      const li = document.createElement("li");
      li.textContent = tip;
      refs.quickTips.appendChild(li);
    });
  }

  function renderFridge() {
    const query = normalizeText(refs.fridgeSearch.value || "");
    const category = refs.fridgeCategoryFilter.value || "all";
    const sort = refs.fridgeSort.value || "expiry-asc";

    const filtered = state.items
      .filter((item) => {
        const nameMatch = normalizeText(item.name).includes(query);
        const categoryMatch = category === "all" || item.category === category;
        return nameMatch && categoryMatch;
      })
      .sort((a, b) => compareItems(a, b, sort));

    refs.fridgeList.innerHTML = "";
    refs.fridgeEmpty.classList.toggle("hidden", filtered.length > 0);

    filtered.forEach((item) => {
      const status = getItemStatus(item);
      const left = daysUntil(item.expiry);
      const cat = getCategoryById(item.category);
      const card = document.createElement("article");
      card.className = `product-card ${status}`;
      card.dataset.id = item.id;
      card.style.borderLeft = `4px solid ${cat.color}`;
      card.innerHTML = `
        <div class="product-head">
          <div>
            <p class="product-title">${cat.icon} ${escapeHtml(item.name)}</p>
            <p class="product-meta"><span class="category-dot" style="background:${cat.color}"></span>${categoryLabel(item.category)} | ${t("fridge.quantity")}: ${item.quantity}</p>
          </div>
          <span class="countdown ${status}">${formatCountdown(left)}</span>
        </div>
        <div class="product-actions">
          <button type="button" class="btn ghost small" data-fridge-action="edit">${t("common.edit")}</button>
          <button type="button" class="btn ghost small" data-fridge-action="consume">${t("common.consume")}</button>
          <button type="button" class="btn danger small" data-fridge-action="delete">${t("common.delete")}</button>
        </div>
      `;
      refs.fridgeList.appendChild(card);
      attachSwipeGesture(card, item.id);
    });
  }

  function handleFridgeAction(event) {
    const btn = event.target.closest("[data-fridge-action]");
    if (!btn) return;
    const card = btn.closest(".product-card");
    if (!card) return;
    const id = card.dataset.id;
    const action = btn.dataset.fridgeAction;

    if (action === "edit") {
      const item = state.items.find((entry) => entry.id === id);
      if (item) openItemModal(item);
    }
    if (action === "consume") {
      consumeItem(id);
    }
    if (action === "delete") {
      deleteItem(id);
    }
  }

  function attachSwipeGesture(card, itemId) {
    let pointerId = null;
    let startX = 0;
    let moved = 0;

    card.addEventListener("pointerdown", (event) => {
      pointerId = event.pointerId;
      startX = event.clientX;
      moved = 0;
      card.classList.add("swiping");
      card.setPointerCapture(pointerId);
    });

    card.addEventListener("pointermove", (event) => {
      if (pointerId !== event.pointerId) return;
      moved = Math.max(-130, Math.min(130, event.clientX - startX));
      card.style.setProperty("--swipe", `${moved}px`);
    });

    card.addEventListener("pointerup", () => {
      card.classList.remove("swiping");
      card.style.setProperty("--swipe", "0px");
      if (moved <= -100) {
        consumeItem(itemId, true);
      } else if (moved >= 100) {
        const item = state.items.find((entry) => entry.id === itemId);
        if (item) openItemModal(item);
      }
      moved = 0;
      pointerId = null;
    });

    card.addEventListener("pointercancel", () => {
      card.classList.remove("swiping");
      card.style.setProperty("--swipe", "0px");
      moved = 0;
      pointerId = null;
    });
  }

  function compareItems(a, b, sort) {
    if (sort === "expiry-asc") return daysUntil(a.expiry) - daysUntil(b.expiry);
    if (sort === "expiry-desc") return daysUntil(b.expiry) - daysUntil(a.expiry);
    if (sort === "name-asc") return a.name.localeCompare(b.name);
    if (sort === "qty-desc") return b.quantity - a.quantity;
    return 0;
  }

  function getItemStatus(item) {
    const left = daysUntil(item.expiry);
    if (left < 0) return "danger";
    if (left <= 2) return "warning";
    return "ok";
  }

  function openItemModal(item = null) {
    refs.itemForm.reset();
    refs.itemId.value = item ? item.id : "";
    refs.itemName.value = item ? item.name : "";
    refs.itemCategory.value = item ? item.category : "vegetable";
    refs.itemQuantity.value = item ? item.quantity : 1;
    refs.itemExpiry.value = item ? item.expiry : todayAsInput();
    refs.itemModalTitle.textContent = item ? t("fridge.editProduct") : t("fridge.addProduct");
    refs.itemModal.classList.remove("hidden");
  }

  function closeItemModal() {
    refs.itemModal.classList.add("hidden");
  }

  function handleItemSubmit(event) {
    event.preventDefault();
    const id = refs.itemId.value || uid();
    const name = refs.itemName.value.trim();
    const category = refs.itemCategory.value;
    const quantity = Math.max(1, Number(refs.itemQuantity.value || 1));
    const expiry = refs.itemExpiry.value;

    if (!name) {
      toast(t("messages.requiredName"), "warning");
      refs.itemName.classList.add("shake");
      setTimeout(() => refs.itemName.classList.remove("shake"), 320);
      return;
    }
    if (!expiry) {
      toast(t("messages.missingExpiry"), "warning");
      return;
    }

    const existingIndex = state.items.findIndex((entry) => entry.id === id);
    const payload = {
      id,
      name,
      category,
      quantity,
      expiry,
      createdAt: existingIndex >= 0 ? state.items[existingIndex].createdAt : Date.now(),
      updatedAt: Date.now()
    };

    if (existingIndex >= 0) {
      state.items[existingIndex] = payload;
      toast(t("messages.itemUpdated"), "success");
    } else {
      state.items.push(payload);
      toast(t("messages.itemAdded"), "success");
    }

    haptic(12);
    closeItemModal();
    saveState();
    renderAll();
    runSmartNotifications();
  }

  function consumeItem(id, bySwipe = false) {
    const index = state.items.findIndex((item) => item.id === id);
    if (index < 0) return;
    const [removed] = state.items.splice(index, 1);
    state.stats.consumed += removed.quantity;
    state.stats.moneySaved += estimateItemValue(removed);
    addWeeklySignal("consumed", removed.quantity);
    saveState();
    renderAll();
    if (bySwipe) {
      toast(`${t("messages.itemConsumed")} <->`, "success");
    } else {
      toast(t("messages.itemConsumed"), "success");
    }
  }

  function deleteItem(id) {
    const index = state.items.findIndex((item) => item.id === id);
    if (index < 0) return;
    const [removed] = state.items.splice(index, 1);
    state.stats.discarded += removed.quantity;
    state.stats.categoryWaste[removed.category] = (state.stats.categoryWaste[removed.category] || 0) + removed.quantity;
    addWeeklySignal("discarded", removed.quantity);
    saveState();
    renderAll();
    toast(t("messages.itemDeleted"), "danger");
  }

  function renderRecipes() {
    const itemHash = JSON.stringify(state.items.map((item) => `${item.name}-${item.category}-${item.quantity}`));
    const filter = refs.recipeFilter.value || "all";
    let suggestions;

    if (itemHash !== lastItemsHash) {
      state.generatedRecipes = buildRecipeSuggestions();
      lastItemsHash = itemHash;
    }
    suggestions = state.generatedRecipes || buildRecipeSuggestions();

    if (filter !== "all") {
      suggestions = suggestions.filter((recipe) => recipe.category === filter);
    }

    refs.recipesGrid.innerHTML = "";
    if (!suggestions.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = `<p class="empty-title">${t("recipes.noRecipes")}</p>`;
      refs.recipesGrid.appendChild(empty);
      return;
    }

    suggestions.forEach((recipe) => {
      const card = document.createElement("article");
      card.className = "recipe-card";
      card.dataset.id = recipe.id;
      const saved = state.savedRecipes.includes(recipe.id);
      const safeIngredients = recipe.usedIngredients.map((entry) => escapeHtml(entry)).join(", ");
      card.innerHTML = `
        <div class="recipe-image">
          <img src="${recipe.image}" alt="${escapeHtml(recipe.title)}" loading="lazy">
        </div>
        <div class="recipe-content">
          <h4>${escapeHtml(recipe.title)}</h4>
          <p class="recipe-meta">
            <span>${t("recipes.time", { min: recipe.time })}</span>
            <span>${t(`recipes.difficulty.${recipe.difficulty}`)}</span>
            <span>${recipe.compatibility}% match</span>
          </p>
          <p class="recipe-ingredients">${t("recipes.ingredients")}: ${safeIngredients || "-"}</p>
          <div class="recipe-actions">
            <button type="button" class="btn primary small" data-recipe-action="cook">${t("common.cook")}</button>
            <button type="button" class="btn ghost small" data-recipe-action="save">${saved ? t("common.saved") : t("common.save")}</button>
          </div>
        </div>
      `;
      const recipeImage = card.querySelector(".recipe-image img");
      if (recipeImage) {
        recipeImage.addEventListener("error", () => {
          const imageHost = recipeImage.closest(".recipe-image");
          if (imageHost) imageHost.classList.add("fallback");
        });
      }
      refs.recipesGrid.appendChild(card);
    });
  }

  function buildRecipeSuggestions() {
    const items = state.items;
    const tokens = collectIngredientTokens(items);

    const scored = RECIPE_TEMPLATES.map((recipe) => {
      const matchedNeeds = recipe.needs.filter((need) => tokens.includes(normalizeText(need)));
      const compatible = Math.min(100, Math.round((matchedNeeds.length / Math.max(1, recipe.needs.length)) * 100));
      const usedIngredients = deriveIngredientsForRecipe(recipe, items);
      return {
        id: recipe.id,
        category: recipe.category,
        title: recipe.title[state.profile.lang],
        image: recipe.image,
        time: recipe.time,
        difficulty: recipe.difficulty,
        compatibility: compatible,
        usedIngredients
      };
    })
      .sort((a, b) => b.compatibility - a.compatibility)
      .slice(0, 8);

    return scored;
  }

  function handleRecipeAction(event) {
    const btn = event.target.closest("[data-recipe-action]");
    if (!btn) return;
    const card = btn.closest(".recipe-card");
    if (!card) return;
    const id = card.dataset.id;
    const action = btn.dataset.recipeAction;

    if (action === "save") {
      toggleSavedRecipe(id);
      renderRecipes();
    }
    if (action === "cook") {
      simulateCooking(id);
    }
  }

  function toggleSavedRecipe(id) {
    const idx = state.savedRecipes.indexOf(id);
    if (idx >= 0) {
      state.savedRecipes.splice(idx, 1);
      toast(t("messages.recipeUnsaved"), "warning");
    } else {
      state.savedRecipes.push(id);
      toast(t("messages.recipeSaved"), "success");
    }
    saveState();
  }

  function simulateCooking(recipeId) {
    const recipe = (state.generatedRecipes || []).find((entry) => entry.id === recipeId);
    if (!recipe) return;

    recipe.usedIngredients.forEach((ingredientName) => {
      const item = state.items.find((entry) => normalizeText(entry.name).includes(normalizeText(ingredientName)));
      if (!item) return;
      item.quantity -= 1;
      state.stats.consumed += 1;
      state.stats.moneySaved += estimateItemValue(item, 1);
      if (item.quantity <= 0) {
        state.items = state.items.filter((entry) => entry.id !== item.id);
      }
    });

    addWeeklySignal("consumed", 1);
    saveState();
    toast(t("messages.recipeCooking"), "success");
    renderAll();
  }

  function collectIngredientTokens(items) {
    const tokens = new Set();
    items.forEach((item) => {
      normalizeText(item.name)
        .split(/[^a-z0-9]+/)
        .filter(Boolean)
        .forEach((token) => tokens.add(token));
      tokens.add(normalizeText(item.category));
      getCategoryById(item.category).tokens.forEach((token) => tokens.add(normalizeText(token)));
    });
    return Array.from(tokens);
  }

  function deriveIngredientsForRecipe(recipe, items) {
    const list = [];
    items.forEach((item) => {
      const normalizedName = normalizeText(item.name);
      const cat = getCategoryById(item.category);
      const match = recipe.needs.some((need) => normalizedName.includes(normalizeText(need)) || cat.tokens.includes(need));
      if (match) {
        list.push(item.name);
      }
    });
    return list.slice(0, 4);
  }

  function renderShopping() {
    refs.shoppingList.innerHTML = "";
    refs.shoppingEmpty.classList.toggle("hidden", state.shopping.length > 0);

    state.shopping.forEach((item) => {
      const li = document.createElement("li");
      li.className = "shopping-item";
      li.dataset.id = item.id;
      li.draggable = true;
      li.innerHTML = `
          <button type="button" class="check-wrap ${item.done ? "checked" : ""}" data-shopping-action="toggle">${item.done ? "v" : ""}</button>
        <div>
          <p class="shopping-name ${item.done ? "done" : ""}">${escapeHtml(item.name)}</p>
          <small class="product-meta">${categoryLabel(item.category)}</small>
        </div>
        <div>
          <button type="button" class="icon-btn drag-handle" title="Drag" aria-label="Drag" data-shopping-action="drag">||</button>
          <button type="button" class="icon-btn" title="Delete" aria-label="Delete" data-shopping-action="delete">x</button>
        </div>
      `;
      refs.shoppingList.appendChild(li);
    });
  }

  function addShoppingManual() {
    const name = refs.shoppingInput.value.trim();
    const category = refs.shoppingCategory.value || "other";
    if (!name) return;

    state.shopping.push({
      id: uid(),
      name,
      category,
      done: false
    });
    refs.shoppingInput.value = "";
    saveState();
    renderShopping();
    toast(t("messages.shoppingAdded"), "success");
  }

  function generateShoppingFromFridge() {
    const needed = [];
    const expired = state.items.filter((item) => daysUntil(item.expiry) < 0);
    const low = state.items.filter((item) => item.quantity <= 1 || daysUntil(item.expiry) <= 1);

    expired.forEach((item) => {
      needed.push({ name: item.name, category: item.category });
    });
    low.forEach((item) => {
      needed.push({ name: item.name, category: item.category });
    });

    if (!needed.length) {
      needed.push(
        { name: state.profile.lang === "it" ? "Pane" : "Bread", category: "other" },
        { name: state.profile.lang === "it" ? "Uova" : "Eggs", category: "other" }
      );
    }

    needed.forEach((entry) => {
      if (state.shopping.some((item) => normalizeText(item.name) === normalizeText(entry.name))) return;
      state.shopping.push({
        id: uid(),
        name: entry.name,
        category: entry.category,
        done: false
      });
    });

    saveState();
    renderShopping();
    toast(t("messages.shoppingGenerated"), "success");
  }

  function handleShoppingAction(event) {
    const btn = event.target.closest("[data-shopping-action]");
    if (!btn) return;
    const li = btn.closest(".shopping-item");
    if (!li) return;
    const id = li.dataset.id;
    const action = btn.dataset.shoppingAction;

    if (action === "toggle") {
      const item = state.shopping.find((entry) => entry.id === id);
      if (!item) return;
      item.done = !item.done;
      saveState();
      renderShopping();
      if (item.done) toast(t("messages.shoppingChecked"), "success");
    }
    if (action === "delete") {
      state.shopping = state.shopping.filter((entry) => entry.id !== id);
      saveState();
      renderShopping();
    }
  }

  function handleShoppingDragStart(event) {
    const row = event.target.closest(".shopping-item");
    if (!row) return;
    dragShoppingId = row.dataset.id;
    row.classList.add("dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", dragShoppingId);
  }

  function handleShoppingDragOver(event) {
    event.preventDefault();
    const targetRow = event.target.closest(".shopping-item");
    if (!targetRow || !dragShoppingId || targetRow.dataset.id === dragShoppingId) return;
    reorderShopping(dragShoppingId, targetRow.dataset.id);
  }

  function handleShoppingTouchStart(event) {
    if (event.pointerType !== "touch") return;
    const handle = event.target.closest("[data-shopping-action='drag']");
    if (!handle) return;
    const row = handle.closest(".shopping-item");
    if (!row) return;
    dragShoppingId = row.dataset.id;
    row.classList.add("dragging");
  }

  function handleShoppingTouchMove(event) {
    if (event.pointerType !== "touch" || !dragShoppingId) return;
    const element = document.elementFromPoint(event.clientX, event.clientY);
    const target = element && element.closest ? element.closest(".shopping-item") : null;
    if (!target || target.dataset.id === dragShoppingId) return;
    reorderShopping(dragShoppingId, target.dataset.id);
  }

  function reorderShopping(fromId, toId) {
    const fromIndex = state.shopping.findIndex((item) => item.id === fromId);
    const toIndex = state.shopping.findIndex((item) => item.id === toId);
    if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return;
    const [moved] = state.shopping.splice(fromIndex, 1);
    state.shopping.splice(toIndex, 0, moved);
    saveState();
    renderShopping();
  }

  function renderStats() {
    const consumed = state.stats.consumed;
    const discarded = state.stats.discarded;
    const savedMoney = state.stats.moneySaved;
    const wasteAvoided = consumed + discarded > 0 ? Math.round((consumed / (consumed + discarded)) * 100) : 0;
    const worst = getWorstCategory();

    animateCounter(refs.statConsumed, consumed, (v) => String(v));
    animateCounter(refs.statDiscarded, discarded, (v) => String(v));
    animateCounter(refs.statMoneySaved, savedMoney, (v) => formatCurrency(v));
    animateCounter(refs.statWasteAvoided, wasteAvoided, (v) => `${v}%`);

    refs.worstCategoryLabel.textContent = `${t("stats.mostWastedPrefix")}: ${worst}`;
    renderWeeklyBars();
  }

  function renderWeeklyBars() {
    refs.weeklyBars.innerHTML = "";
    const labels = t("week");
    const points = state.stats.weekly;
    const max = Math.max(...points, 1);
    points.forEach((value, index) => {
      const row = document.createElement("div");
      row.className = "weekly-row";
      row.innerHTML = `
        <span>${labels[index]}</span>
        <span class="weekly-track"><span class="weekly-fill" style="width:${Math.round((value / max) * 100)}%"></span></span>
        <strong>${value}</strong>
      `;
      refs.weeklyBars.appendChild(row);
    });
  }
  function renderSettings() {
    refs.profileSummary.textContent = `${state.profile.name || t("header.fallbackName")} - ${state.profile.household} - ${state.profile.lang.toUpperCase()}`;
    toggleChoiceButtons(refs.settingsLang, state.profile.lang);
    refs.themeToggle.classList.toggle("active", state.profile.theme === "dark");
    refs.themeToggle.setAttribute("aria-checked", String(state.profile.theme === "dark"));
    refs.notificationToggle.classList.toggle("active", Boolean(state.profile.notifications));
    refs.notificationToggle.setAttribute("aria-checked", String(Boolean(state.profile.notifications)));
    const premiumActive = Boolean(state.profile.premiumActive);
    refs.premiumStatus.textContent = premiumActive
      ? t("premium.activeSince", { date: formatShortDate(state.profile.premiumSince || Date.now()) })
      : t("premium.inactive");
    refs.premiumStatus.classList.toggle("active", premiumActive);
    refs.confirmPremiumBtn.disabled = premiumActive;
    refs.upgradeBtn.disabled = premiumActive;
  }

  function localizeStaticText() {
    document.documentElement.lang = state.profile.lang;
    refs.viewTitle.textContent = t(`nav.${currentView}`);
    refs.headerKicker.textContent = t("header.greeting", {
      name: state.profile.name || t("header.fallbackName")
    });
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      node.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.dataset.i18nPlaceholder;
      node.setAttribute("placeholder", t(key));
    });
  }

  function populateDynamicOptions() {
    fillCategorySelect(refs.itemCategory, false);
    fillCategorySelect(refs.shoppingCategory, false);
    fillCategorySelect(refs.fridgeCategoryFilter, true, t("fridge.allCategories"));

    replaceOptions(refs.fridgeSort, [
      { value: "expiry-asc", label: t("fridge.sortExpirySoon") },
      { value: "expiry-desc", label: t("fridge.sortExpiryLate") },
      { value: "name-asc", label: t("fridge.sortName") },
      { value: "qty-desc", label: t("fridge.sortQuantity") }
    ], refs.fridgeSort.value || "expiry-asc");

    replaceOptions(refs.recipeFilter, [
      { value: "all", label: t("recipes.allCategories") },
      { value: "quick", label: t("recipes.quick") },
      { value: "healthy", label: t("recipes.healthy") },
      { value: "comfort", label: t("recipes.comfort") },
      { value: "budget", label: t("recipes.budget") }
    ], refs.recipeFilter.value || "all");
  }

  function fillCategorySelect(select, includeAll = false, allLabel = "") {
    const current = select.value;
    const options = [];
    if (includeAll) {
      options.push({ value: "all", label: allLabel || t("fridge.allCategories") });
    }
    CATEGORIES.forEach((cat) => {
      options.push({
        value: cat.id,
        label: `${cat.icon} ${cat.label[state.profile.lang]}`
      });
    });
    replaceOptions(select, options, current || (includeAll ? "all" : "vegetable"));
  }

  function replaceOptions(select, options, selectedValue) {
    const previous = selectedValue || select.value;
    select.innerHTML = "";
    options.forEach((entry) => {
      const option = document.createElement("option");
      option.value = entry.value;
      option.textContent = entry.label;
      if (entry.value === previous) option.selected = true;
      select.appendChild(option);
    });
    if (!select.value && options[0]) {
      select.value = options[0].value;
    }
  }

  function toggleChoiceButtons(container, value) {
    container.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.value === value);
    });
  }

  function setupOnboardingDraft() {
    onboardingDraft = {
      name: state.profile.name || "",
      household: state.profile.household || 1,
      notifications: Boolean(state.profile.notifications),
      theme: state.profile.theme || "light",
      lang: state.profile.lang || detectLang()
    };
    refs.obName.value = onboardingDraft.name;
    refs.obHousehold.value = onboardingDraft.household;
    toggleChoiceButtons(refs.obNotifyChoices, String(onboardingDraft.notifications));
    toggleChoiceButtons(refs.obThemeChoices, onboardingDraft.theme);
    toggleChoiceButtons(refs.obLangChoices, onboardingDraft.lang);
    setOnboardingStep(0);
  }

  function openOnboarding() {
    setupOnboardingDraft();
    refs.onboarding.classList.remove("hidden");
  }

  function closeOnboarding() {
    refs.onboarding.classList.add("hidden");
  }

  function setOnboardingStep(step) {
    onboardingStep = step;
    const progress = ((step + 1) / ONBOARDING_STEPS) * 100;
    refs.onboardingProgress.style.width = `${progress}%`;
    refs.onboardingForm.querySelectorAll(".onboarding-step").forEach((node) => {
      node.classList.toggle("active", Number(node.dataset.step) === step);
    });
    refs.onboardingPrev.style.visibility = step === 0 ? "hidden" : "visible";
    refs.onboardingNext.textContent = step === ONBOARDING_STEPS - 1 ? t("common.finish") : t("common.next");
  }

  async function handleOnboardingNext() {
    if (onboardingStep === 0) {
      const name = refs.obName.value.trim();
      if (!name) {
        toast(t("messages.requiredName"), "warning");
        return;
      }
      onboardingDraft.name = name;
    }
    if (onboardingStep === 1) {
      const household = Number(refs.obHousehold.value);
      if (!household || household < 1) {
        toast(t("messages.invalidHousehold"), "warning");
        return;
      }
      onboardingDraft.household = Math.min(20, household);
    }

    if (onboardingStep < ONBOARDING_STEPS - 1) {
      setOnboardingStep(onboardingStep + 1);
      return;
    }

    state.profile.name = onboardingDraft.name;
    state.profile.household = onboardingDraft.household;
    state.profile.notifications = onboardingDraft.notifications;
    state.profile.theme = onboardingDraft.theme;
    state.profile.lang = onboardingDraft.lang;
    state.onboarded = true;

    applyLanguage(state.profile.lang);
    applyTheme(state.profile.theme, true);
    if (state.profile.notifications) {
      await ensureNotificationPermission();
    }

    saveState();
    closeOnboarding();
    renderAll();
    toast(t("messages.welcome", { name: state.profile.name }), "success");
  }

  function applyTheme(theme, persist = true) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    state.profile.theme = next;
    if (persist) saveState();
  }

  function applyLanguage(lang) {
    state.profile.lang = lang === "it" ? "it" : "en";
    lastItemsHash = "";
    localizeStaticText();
  }

  async function ensureNotificationPermission() {
    if (!("Notification" in window)) {
      return;
    }
    if (Notification.permission === "granted") return;
    if (Notification.permission === "denied") {
      toast(t("messages.notificationsDenied"), "warning");
      return;
    }
    try {
      const result = await Notification.requestPermission();
      if (result === "denied") {
        toast(t("messages.notificationsDenied"), "warning");
      }
    } catch (error) {
      console.error(error);
    }
  }

  function startNotificationLoop() {
    if (notificationTimer) clearInterval(notificationTimer);
    notificationTimer = setInterval(runSmartNotifications, 60 * 1000);
    runSmartNotifications();
  }

  function runSmartNotifications() {
    if (!state.profile.notifications) return;
    const dayKey = todayAsInput();
    state.notificationLog = state.notificationLog || {};

    const urgent = state.items.filter((item) => daysUntil(item.expiry) <= 1).slice(0, 3);
    urgent.forEach((item) => {
      const key = `${dayKey}-${item.id}`;
      if (state.notificationLog[key]) return;
      const left = daysUntil(item.expiry);
      let body = "";
      if (left < 0) body = t("messages.expiredAlert", { name: item.name });
      else if (left === 0) body = t("messages.expiresTodayAlert", { name: item.name });
      else body = t("messages.expiresTomorrowAlert", { name: item.name });
      sendNotification(t("app.name"), body, left < 0 ? "danger" : "warning");
      state.notificationLog[key] = true;
    });

    const reminderKey = `${dayKey}-shopping-reminder`;
    if (state.shopping.some((item) => !item.done) && !state.notificationLog[reminderKey]) {
      sendNotification(t("app.name"), t("messages.shoppingReminder"), "warning");
      state.notificationLog[reminderKey] = true;
    }

    saveState();
  }

  function sendNotification(title, body, type) {
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(title, { body });
      } catch (error) {
        console.error(error);
      }
    }
    toast(body, type);
  }

  function triggerFakeSync() {
    refs.syncBtn.classList.add("syncing");
    toast(t("messages.syncing"), "warning");
    setTimeout(() => {
      refs.syncBtn.classList.remove("syncing");
      state.lastSync = Date.now();
      saveState();
      toast(t("messages.synced"), "success");
    }, 1300);
  }

  function startPremiumCheckout() {
    if (state.profile.premiumActive) {
      toast(t("messages.premiumAlreadyActive"), "success");
      return;
    }

    state.profile.pendingPremiumCheckout = true;
    state.profile.pendingPremiumAt = Date.now();
    saveState();

    const checkoutLink = new URL(STRIPE_PAYMENT_LINK);
    checkoutLink.searchParams.set("utm_source", "expiry_app");
    checkoutLink.searchParams.set("utm_campaign", "premium_subscription");
    checkoutLink.searchParams.set("client_reference_id", buildClientReferenceId());

    toast(t("messages.premiumCheckoutOpening"), "warning");
    const opened = window.open(checkoutLink.toString(), "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = checkoutLink.toString();
      return;
    }
    toast(t("messages.premiumPending"), "warning", 4200);
  }

  function confirmPremiumActivation(fromUser = false) {
    if (state.profile.premiumActive) {
      toast(t("messages.premiumAlreadyActive"), "success");
      return;
    }
    if (fromUser && !state.profile.pendingPremiumCheckout) {
      toast(t("messages.premiumNeedCheckout"), "warning");
      return;
    }

    state.profile.premiumActive = true;
    state.profile.premiumSince = Date.now();
    state.profile.pendingPremiumCheckout = false;
    state.profile.pendingPremiumAt = null;
    saveState();
    renderSettings();
    toast(t("messages.premiumActivated"), "success");
  }

  function checkStripeReturn() {
    const params = new URLSearchParams(window.location.search);
    const stripeState = (params.get("stripe") || params.get("payment") || params.get("premium") || "").toLowerCase();

    if (["success", "paid", "1", "true"].includes(stripeState)) {
      confirmPremiumActivation(false);
    }

    if (["cancel", "cancelled", "canceled", "0", "false"].includes(stripeState)) {
      toast(t("messages.premiumNeedCheckout"), "warning");
    }

    if (params.has("stripe") || params.has("payment") || params.has("premium")) {
      const clean = `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState({}, "", clean);
    }
  }

  function resetAllData() {
    if (!window.confirm(t("settings.resetConfirm"))) return;
    state = createDefaultState();
    applyLanguage(state.profile.lang);
    applyTheme(state.profile.theme, false);
    saveState();
    renderAll();
    openOnboarding();
    toast(t("messages.resetDone"), "warning");
  }

  function animateCounter(element, target, formatter = String) {
    const current = Number(animatedValues.get(element) ?? element.textContent.replace(/[^\d.-]/g, "")) || 0;
    const startTime = performance.now();
    const duration = 480;
    const delta = target - current;
    animatedValues.set(element, target);

    function frame(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = current + delta * eased;
      element.textContent = formatter(Math.round(value * 100) / 100);
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderLoadingOff() {
    refs.loadingScreen.classList.add("fade-out");
    setTimeout(() => refs.loadingScreen.classList.add("hidden"), 500);
  }

  function showLoadingScreen() {
    refs.loadingScreen.classList.remove("hidden");
    setTimeout(renderLoadingOff, 650);
  }

  function toast(message, type = "info", timeout = 3200) {
    const node = document.createElement("div");
    node.className = `toast ${type}`;
    node.textContent = message;
    refs.toastRoot.appendChild(node);
    setTimeout(() => {
      node.style.opacity = "0";
      node.style.transform = "translateY(-4px)";
      setTimeout(() => node.remove(), 220);
    }, timeout);
  }

  function createRippleEffect(event) {
    const host = event.target.closest(".btn, .icon-btn, .choice-btn, .nav-btn, .fab, .check-wrap, .toggle-btn");
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    host.appendChild(ripple);
    setTimeout(() => ripple.remove(), 560);
    haptic(8);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (error) {
      console.error(error);
      return createDefaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function createDefaultState() {
    const lang = detectLang();
    const theme = detectTheme();
    return {
      onboarded: false,
      profile: {
        name: "",
        household: 1,
        notifications: false,
        theme,
        lang,
        premiumActive: false,
        premiumSince: null,
        pendingPremiumCheckout: false,
        pendingPremiumAt: null
      },
      items: [],
      shopping: [],
      savedRecipes: [],
      generatedRecipes: [],
      notificationLog: {},
      lastSync: null,
      stats: {
        consumed: 0,
        discarded: 0,
        moneySaved: 0,
        categoryWaste: {},
        weekly: Array.from({ length: 7 }, () => rand(2, 10))
      }
    };
  }

  function normalizeState(input) {
    const fallback = createDefaultState();
    const normalized = {
      ...fallback,
      ...input,
      profile: {
        ...fallback.profile,
        ...(input && input.profile ? input.profile : {})
      },
      stats: {
        ...fallback.stats,
        ...(input && input.stats ? input.stats : {}),
        categoryWaste: {
          ...fallback.stats.categoryWaste,
          ...(input && input.stats && input.stats.categoryWaste ? input.stats.categoryWaste : {})
        },
        weekly: Array.isArray(input && input.stats && input.stats.weekly) && input.stats.weekly.length === 7
          ? input.stats.weekly.map((v) => Number(v) || 0)
          : fallback.stats.weekly
      },
      items: Array.isArray(input && input.items) ? input.items.map(sanitizeItem).filter(Boolean) : [],
      shopping: Array.isArray(input && input.shopping) ? input.shopping.map(sanitizeShopping).filter(Boolean) : [],
      savedRecipes: Array.isArray(input && input.savedRecipes) ? input.savedRecipes.filter(Boolean) : [],
      generatedRecipes: Array.isArray(input && input.generatedRecipes) ? input.generatedRecipes : [],
      notificationLog: typeof (input && input.notificationLog) === "object" && input.notificationLog !== null ? input.notificationLog : {}
    };
    if (normalized.profile.lang !== "it" && normalized.profile.lang !== "en") normalized.profile.lang = fallback.profile.lang;
    if (normalized.profile.theme !== "light" && normalized.profile.theme !== "dark") normalized.profile.theme = fallback.profile.theme;
    normalized.profile.premiumActive = Boolean(normalized.profile.premiumActive);
    normalized.profile.premiumSince = normalized.profile.premiumSince ? Number(normalized.profile.premiumSince) : null;
    normalized.profile.pendingPremiumCheckout = Boolean(normalized.profile.pendingPremiumCheckout);
    normalized.profile.pendingPremiumAt = normalized.profile.pendingPremiumAt ? Number(normalized.profile.pendingPremiumAt) : null;
    return normalized;
  }

  function sanitizeItem(item) {
    if (!item || typeof item !== "object") return null;
    const name = String(item.name || "").trim();
    if (!name) return null;
    return {
      id: item.id || uid(),
      name,
      category: categoryExists(item.category) ? item.category : "other",
      quantity: Math.max(1, Number(item.quantity) || 1),
      expiry: item.expiry || todayAsInput(),
      createdAt: item.createdAt || Date.now(),
      updatedAt: item.updatedAt || Date.now()
    };
  }

  function sanitizeShopping(item) {
    if (!item || typeof item !== "object") return null;
    const name = String(item.name || "").trim();
    if (!name) return null;
    return {
      id: item.id || uid(),
      name,
      category: categoryExists(item.category) ? item.category : "other",
      done: Boolean(item.done)
    };
  }

  function addWeeklySignal(type, amount) {
    const dayIdx = weekIndex(new Date());
    const delta = Math.max(1, Math.round(amount));
    if (type === "discarded") {
      state.stats.weekly[dayIdx] = Math.min(100, state.stats.weekly[dayIdx] + delta);
    } else {
      state.stats.weekly[dayIdx] = Math.max(0, state.stats.weekly[dayIdx] - Math.round(delta / 2));
    }
  }

  function getWorstCategory() {
    const waste = state.stats.categoryWaste;
    const entries = Object.entries(waste).sort((a, b) => b[1] - a[1]);
    if (!entries.length || entries[0][1] <= 0) return t("stats.none");
    return categoryLabel(entries[0][0]);
  }

  function estimateItemValue(item, forcedQty) {
    const qty = forcedQty || item.quantity || 1;
    const base = {
      vegetable: 1.3,
      fruit: 1.15,
      meat: 3.4,
      dairy: 1.8,
      frozen: 2.2,
      drinks: 1.1,
      snacks: 1.4,
      other: 1.6
    };
    return Number(((base[item.category] || 1.5) * qty).toFixed(2));
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat(state.profile.lang === "it" ? "it-IT" : "en-GB", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 2
    }).format(value);
  }

  function formatShortDate(timestamp) {
    const locale = state.profile.lang === "it" ? "it-IT" : "en-GB";
    return new Date(timestamp).toLocaleDateString(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  }

  function formatCountdown(days) {
    if (days < 0) return t("time.daysAgo", { count: Math.abs(days) });
    if (days === 0) return t("time.today");
    if (days === 1) return t("time.tomorrow");
    return t("time.inDays", { count: days });
  }

  function daysUntil(inputDate) {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const expiry = new Date(inputDate);
    expiry.setHours(0, 0, 0, 0);
    return Math.round((expiry - now) / DAY_MS);
  }

  function categoryExists(id) {
    return CATEGORIES.some((cat) => cat.id === id);
  }

  function getCategoryById(id) {
    return CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[CATEGORIES.length - 1];
  }

  function categoryLabel(id) {
    const cat = getCategoryById(id);
    return cat.label[state.profile.lang];
  }

  function weekIndex(date) {
    const day = date.getDay();
    return day === 0 ? 6 : day - 1;
  }

  function t(key, vars = {}) {
    const langData = TRANSLATIONS[state.profile.lang] || TRANSLATIONS.it;
    const value = resolvePath(langData, key);
    if (value === undefined) return key;
    if (Array.isArray(value)) return value;
    if (typeof value !== "string") return String(value);
    return value.replace(/\{(.*?)\}/g, (_, token) => {
      return token in vars ? String(vars[token]) : `{${token}}`;
    });
  }

  function resolvePath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && part in acc ? acc[part] : undefined), obj);
  }

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function todayAsInput() {
    return new Date().toISOString().slice(0, 10);
  }

  function buildClientReferenceId() {
    const seed = `${state.profile.name || "user"}_${Date.now()}`;
    const safe = seed.toLowerCase().replace(/[^a-z0-9_-]/g, "");
    return safe.slice(0, 40) || `expiry_${Date.now()}`;
  }

  function detectLang() {
    return navigator.language && navigator.language.toLowerCase().startsWith("it") ? "it" : "en";
  }

  function detectTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function uid() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function haptic(ms = 10) {
    if ("vibrate" in navigator) navigator.vibrate(ms);
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function bindChoiceGroup(container, onChange) {
    container.addEventListener("click", (event) => {
      const btn = event.target.closest(".choice-btn");
      if (!btn) return;
      container.querySelectorAll(".choice-btn").forEach((node) => node.classList.remove("active"));
      btn.classList.add("active");
      onChange(btn.dataset.value);
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }
})();
