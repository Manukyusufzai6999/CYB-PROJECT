/* =====================================================================
   SafeSight — Language file
   ---------------------------------------------------------------------
   Every word the user sees lives here, in 6 languages.
   To add a language: copy the "en" blocks, translate, and add it to
   "langs" below. Placeholders like {device} and {count} are filled in
   automatically by the translation engine (engine.js).
   ===================================================================== */
window.SS_I18N = {
  langs: [
    { code: 'en', name: 'English',  dir: 'ltr', speech: 'en-US' },
    { code: 'ur', name: 'اردو',      dir: 'rtl', speech: 'ur-PK' },
    { code: 'hi', name: 'हिन्दी',     dir: 'ltr', speech: 'hi-IN' },
    { code: 'ar', name: 'العربية',   dir: 'rtl', speech: 'ar-SA' },
    { code: 'es', name: 'Español',  dir: 'ltr', speech: 'es-ES' },
    { code: 'fr', name: 'Français', dir: 'ltr', speech: 'fr-FR' }
  ],

  /* ------------------------------------------------------------------
     1) Interface words (buttons, headings, labels)
     ------------------------------------------------------------------ */
  ui: {
    en: {
      tagline: 'Security, explained simply',
      overview: 'Overview', alerts: 'Alerts', timeline: 'Timeline', riskScore: 'Risk score', outOf: 'out of 100',
      lvl_safe: 'Safe', lvl_caution: 'Caution', lvl_atRisk: 'At risk', lvl_danger: 'Danger',
      hs_safe: "You're safe right now", ss_safe: 'No serious problems need your attention.',
      hs_caution: 'A few things to check', ss_caution: 'Nothing urgent, but please look at the alerts below.',
      hs_atRisk: 'Your system needs attention', ss_atRisk: 'Some alerts could cause harm if they are ignored.',
      hs_danger: 'Act now — serious threat', ss_danger: 'Follow the recommended steps below as soon as possible.',
      k_open: 'Open alerts', k_critical: 'Urgent', k_resolved: 'Fixed', k_devices: 'Devices watched',
      cat_all: 'All', cat_login: 'Login attempts', cat_network: 'Network', cat_malware: 'Viruses & malware', cat_vuln: 'Weak spots',
      sev_low: 'Low', sev_medium: 'Medium', sev_high: 'High', sev_critical: 'Critical',
      q_what: 'What happened?', q_why: 'Why does it matter?', q_do: 'What should I do?',
      explain: 'Explain', less: 'Show less', resolve: 'Mark as fixed', resolved: 'Fixed', technical: 'Technical details', readAloud: 'Read aloud',
      ch_hourly: 'Alerts in the last 12 hours', ch_severity: 'Open alerts by seriousness', ch_category: 'Open alerts by type',
      liveOn: 'Live demo running', liveOff: 'Start live demo', simulate: 'Simulate an attack', reset: 'Reset demo',
      an_title: 'Translate a technical alert', an_hint: 'Paste a line from any security log and get a plain-language explanation.',
      an_btn: 'Explain it', an_unknown: "We couldn't recognise this alert. Please ask an IT expert.", an_samples: 'Try an example:',
      language: 'Language', noAlerts: 'No alerts here — all clear!', justNow: 'just now', minAgo: '{n} min ago', hAgo: '{n} h ago',
      topActions: 'What to do now', newAlert: 'New alert', designs: 'All designs', techView: 'Technical view', study: 'User study',
      recent: 'Recent activity', footer: 'Demo data — simulated for research purposes.', noActions: 'Nothing to do right now. Well done!', alertsWord: 'alerts'
    },
    ur: {
      tagline: 'سیکیورٹی، آسان الفاظ میں',
      overview: 'جائزہ', alerts: 'انتباہات', timeline: 'ٹائم لائن', riskScore: 'خطرے کا اسکور', outOf: '100 میں سے',
      lvl_safe: 'محفوظ', lvl_caution: 'احتیاط', lvl_atRisk: 'خطرے میں', lvl_danger: 'شدید خطرہ',
      hs_safe: 'آپ اس وقت محفوظ ہیں', ss_safe: 'کسی سنگین مسئلے پر توجہ کی ضرورت نہیں۔',
      hs_caution: 'چند چیزیں دیکھنے کی ضرورت ہے', ss_caution: 'کچھ بھی فوری نہیں، لیکن نیچے دیے گئے انتباہات دیکھ لیں۔',
      hs_atRisk: 'آپ کے سسٹم کو توجہ کی ضرورت ہے', ss_atRisk: 'اگر کچھ انتباہات کو نظر انداز کیا گیا تو نقصان ہو سکتا ہے۔',
      hs_danger: 'فوراً قدم اٹھائیں — سنگین خطرہ', ss_danger: 'جتنی جلدی ممکن ہو نیچے دیے گئے اقدامات پر عمل کریں۔',
      k_open: 'کھلے انتباہات', k_critical: 'فوری', k_resolved: 'حل شدہ', k_devices: 'زیرِ نگرانی آلات',
      cat_all: 'سب', cat_login: 'لاگ اِن کی کوششیں', cat_network: 'نیٹ ورک', cat_malware: 'وائرس اور میلویئر', cat_vuln: 'کمزوریاں',
      sev_low: 'کم', sev_medium: 'درمیانہ', sev_high: 'زیادہ', sev_critical: 'انتہائی سنگین',
      q_what: 'کیا ہوا؟', q_why: 'یہ کیوں اہم ہے؟', q_do: 'مجھے کیا کرنا چاہیے؟',
      explain: 'وضاحت', less: 'کم دکھائیں', resolve: 'حل شدہ قرار دیں', resolved: 'حل ہو گیا', technical: 'تکنیکی تفصیل', readAloud: 'سن کر سمجھیں',
      ch_hourly: 'پچھلے 12 گھنٹوں کے انتباہات', ch_severity: 'سنگینی کے لحاظ سے کھلے انتباہات', ch_category: 'قسم کے لحاظ سے کھلے انتباہات',
      liveOn: 'لائیو ڈیمو جاری ہے', liveOff: 'لائیو ڈیمو شروع کریں', simulate: 'حملے کی نقل کریں', reset: 'ڈیمو دوبارہ شروع کریں',
      an_title: 'تکنیکی انتباہ کا ترجمہ کریں', an_hint: 'کسی بھی سیکیورٹی لاگ کی ایک لائن یہاں لگائیں اور آسان زبان میں وضاحت حاصل کریں۔',
      an_btn: 'سمجھائیں', an_unknown: 'ہم یہ انتباہ نہیں پہچان سکے۔ براہِ کرم کسی آئی ٹی ماہر سے پوچھیں۔', an_samples: 'کوئی مثال آزمائیں:',
      language: 'زبان', noAlerts: 'یہاں کوئی انتباہ نہیں — سب ٹھیک ہے!', justNow: 'ابھی ابھی', minAgo: '{n} منٹ پہلے', hAgo: '{n} گھنٹے پہلے',
      topActions: 'ابھی کیا کریں', newAlert: 'نیا انتباہ', designs: 'تمام ڈیزائن', techView: 'تکنیکی منظر', study: 'صارف مطالعہ',
      recent: 'حالیہ سرگرمی', footer: 'ڈیمو ڈیٹا — تحقیق کے لیے فرضی طور پر تیار کیا گیا۔', noActions: 'اس وقت کچھ کرنے کی ضرورت نہیں۔ شاباش!', alertsWord: 'انتباہات'
    },
    hi: {
      tagline: 'सुरक्षा, आसान भाषा में',
      overview: 'सारांश', alerts: 'चेतावनियाँ', timeline: 'समयरेखा', riskScore: 'जोखिम स्कोर', outOf: '100 में से',
      lvl_safe: 'सुरक्षित', lvl_caution: 'सावधानी', lvl_atRisk: 'जोखिम में', lvl_danger: 'ख़तरा',
      hs_safe: 'आप अभी सुरक्षित हैं', ss_safe: 'किसी गंभीर समस्या पर ध्यान देने की ज़रूरत नहीं है।',
      hs_caution: 'कुछ चीज़ें जाँचनी हैं', ss_caution: 'कुछ भी ज़रूरी नहीं, लेकिन नीचे दी गई चेतावनियाँ देख लें।',
      hs_atRisk: 'आपके सिस्टम को ध्यान देने की ज़रूरत है', ss_atRisk: 'कुछ चेतावनियों को नज़रअंदाज़ करने से नुकसान हो सकता है।',
      hs_danger: 'तुरंत कार्रवाई करें — गंभीर ख़तरा', ss_danger: 'नीचे दिए गए कदम जितनी जल्दी हो सके उठाएँ।',
      k_open: 'खुली चेतावनियाँ', k_critical: 'ज़रूरी', k_resolved: 'ठीक की गईं', k_devices: 'निगरानी में डिवाइस',
      cat_all: 'सभी', cat_login: 'लॉगिन प्रयास', cat_network: 'नेटवर्क', cat_malware: 'वायरस और मैलवेयर', cat_vuln: 'कमज़ोरियाँ',
      sev_low: 'कम', sev_medium: 'मध्यम', sev_high: 'ज़्यादा', sev_critical: 'गंभीर',
      q_what: 'क्या हुआ?', q_why: 'यह क्यों मायने रखता है?', q_do: 'मुझे क्या करना चाहिए?',
      explain: 'समझाएँ', less: 'कम दिखाएँ', resolve: 'ठीक हुआ चिह्नित करें', resolved: 'ठीक हो गया', technical: 'तकनीकी विवरण', readAloud: 'सुनें',
      ch_hourly: 'पिछले 12 घंटों की चेतावनियाँ', ch_severity: 'गंभीरता के अनुसार खुली चेतावनियाँ', ch_category: 'प्रकार के अनुसार खुली चेतावनियाँ',
      liveOn: 'लाइव डेमो चल रहा है', liveOff: 'लाइव डेमो शुरू करें', simulate: 'हमले का अनुकरण करें', reset: 'डेमो रीसेट करें',
      an_title: 'तकनीकी चेतावनी का अनुवाद करें', an_hint: 'किसी भी सुरक्षा लॉग की एक पंक्ति यहाँ चिपकाएँ और आसान भाषा में समझें।',
      an_btn: 'समझाएँ', an_unknown: 'हम इस चेतावनी को पहचान नहीं पाए। कृपया किसी IT विशेषज्ञ से पूछें।', an_samples: 'एक उदाहरण आज़माएँ:',
      language: 'भाषा', noAlerts: 'यहाँ कोई चेतावनी नहीं — सब ठीक है!', justNow: 'अभी', minAgo: '{n} मिनट पहले', hAgo: '{n} घंटे पहले',
      topActions: 'अभी क्या करें', newAlert: 'नई चेतावनी', designs: 'सभी डिज़ाइन', techView: 'तकनीकी दृश्य', study: 'उपयोगकर्ता अध्ययन',
      recent: 'हाल की गतिविधि', footer: 'डेमो डेटा — शोध के लिए बनाया गया।', noActions: 'अभी कुछ करने की ज़रूरत नहीं। बहुत बढ़िया!', alertsWord: 'चेतावनियाँ'
    },
    ar: {
      tagline: 'الأمان، بكلمات بسيطة',
      overview: 'نظرة عامة', alerts: 'التنبيهات', timeline: 'الخط الزمني', riskScore: 'مؤشر الخطر', outOf: 'من 100',
      lvl_safe: 'آمن', lvl_caution: 'تنبيه', lvl_atRisk: 'معرّض للخطر', lvl_danger: 'خطر',
      hs_safe: 'أنت في أمان الآن', ss_safe: 'لا توجد مشكلات خطيرة تحتاج إلى انتباهك.',
      hs_caution: 'بعض الأمور تحتاج إلى مراجعة', ss_caution: 'لا شيء عاجل، لكن يُرجى الاطلاع على التنبيهات أدناه.',
      hs_atRisk: 'نظامك يحتاج إلى انتباه', ss_atRisk: 'قد تُسبب بعض التنبيهات ضررًا إذا تم تجاهلها.',
      hs_danger: 'تصرّف الآن — تهديد خطير', ss_danger: 'اتبع الخطوات الموصى بها أدناه في أسرع وقت ممكن.',
      k_open: 'تنبيهات مفتوحة', k_critical: 'عاجلة', k_resolved: 'تم إصلاحها', k_devices: 'أجهزة مراقَبة',
      cat_all: 'الكل', cat_login: 'محاولات الدخول', cat_network: 'الشبكة', cat_malware: 'الفيروسات والبرامج الضارة', cat_vuln: 'نقاط الضعف',
      sev_low: 'منخفض', sev_medium: 'متوسط', sev_high: 'مرتفع', sev_critical: 'حرج',
      q_what: 'ماذا حدث؟', q_why: 'لماذا يهم ذلك؟', q_do: 'ماذا يجب أن أفعل؟',
      explain: 'اشرح', less: 'عرض أقل', resolve: 'تحديد كمُصلَح', resolved: 'تم الإصلاح', technical: 'التفاصيل التقنية', readAloud: 'استمع',
      ch_hourly: 'التنبيهات خلال آخر 12 ساعة', ch_severity: 'التنبيهات المفتوحة حسب الخطورة', ch_category: 'التنبيهات المفتوحة حسب النوع',
      liveOn: 'العرض المباشر يعمل', liveOff: 'ابدأ العرض المباشر', simulate: 'محاكاة هجوم', reset: 'إعادة ضبط العرض',
      an_title: 'ترجمة تنبيه تقني', an_hint: 'الصق سطرًا من أي سجل أمني واحصل على شرح بلغة بسيطة.',
      an_btn: 'اشرح لي', an_unknown: 'لم نتمكن من التعرف على هذا التنبيه. يُرجى سؤال خبير تقنية معلومات.', an_samples: 'جرّب مثالًا:',
      language: 'اللغة', noAlerts: 'لا توجد تنبيهات هنا — كل شيء على ما يرام!', justNow: 'الآن', minAgo: 'قبل {n} دقيقة', hAgo: 'قبل {n} ساعة',
      topActions: 'ما الذي يجب فعله الآن', newAlert: 'تنبيه جديد', designs: 'كل التصاميم', techView: 'العرض التقني', study: 'دراسة المستخدمين',
      recent: 'النشاط الأخير', footer: 'بيانات تجريبية — تمت محاكاتها لأغراض البحث.', noActions: 'لا شيء مطلوب الآن. أحسنت!', alertsWord: 'تنبيهات'
    },
    es: {
      tagline: 'Seguridad, explicada de forma sencilla',
      overview: 'Resumen', alerts: 'Alertas', timeline: 'Cronología', riskScore: 'Nivel de riesgo', outOf: 'de 100',
      lvl_safe: 'Seguro', lvl_caution: 'Precaución', lvl_atRisk: 'En riesgo', lvl_danger: 'Peligro',
      hs_safe: 'Ahora mismo estás a salvo', ss_safe: 'No hay problemas graves que requieran tu atención.',
      hs_caution: 'Hay algunas cosas que revisar', ss_caution: 'Nada urgente, pero revisa las alertas de abajo.',
      hs_atRisk: 'Tu sistema necesita atención', ss_atRisk: 'Algunas alertas podrían causar daños si se ignoran.',
      hs_danger: 'Actúa ya — amenaza grave', ss_danger: 'Sigue los pasos recomendados lo antes posible.',
      k_open: 'Alertas abiertas', k_critical: 'Urgentes', k_resolved: 'Resueltas', k_devices: 'Dispositivos vigilados',
      cat_all: 'Todas', cat_login: 'Intentos de acceso', cat_network: 'Red', cat_malware: 'Virus y malware', cat_vuln: 'Puntos débiles',
      sev_low: 'Bajo', sev_medium: 'Medio', sev_high: 'Alto', sev_critical: 'Crítico',
      q_what: '¿Qué ha pasado?', q_why: '¿Por qué es importante?', q_do: '¿Qué debo hacer?',
      explain: 'Explicar', less: 'Ver menos', resolve: 'Marcar como resuelta', resolved: 'Resuelta', technical: 'Detalles técnicos', readAloud: 'Escuchar',
      ch_hourly: 'Alertas en las últimas 12 horas', ch_severity: 'Alertas abiertas por gravedad', ch_category: 'Alertas abiertas por tipo',
      liveOn: 'Demo en vivo activa', liveOff: 'Iniciar demo en vivo', simulate: 'Simular un ataque', reset: 'Reiniciar demo',
      an_title: 'Traducir una alerta técnica', an_hint: 'Pega una línea de cualquier registro de seguridad y obtén una explicación sencilla.',
      an_btn: 'Explícamelo', an_unknown: 'No hemos reconocido esta alerta. Consulta a un experto en informática.', an_samples: 'Prueba un ejemplo:',
      language: 'Idioma', noAlerts: 'No hay alertas — ¡todo en orden!', justNow: 'ahora mismo', minAgo: 'hace {n} min', hAgo: 'hace {n} h',
      topActions: 'Qué hacer ahora', newAlert: 'Nueva alerta', designs: 'Todos los diseños', techView: 'Vista técnica', study: 'Estudio de usuarios',
      recent: 'Actividad reciente', footer: 'Datos de demostración — simulados con fines de investigación.', noActions: 'Nada que hacer ahora. ¡Bien hecho!', alertsWord: 'alertas'
    },
    fr: {
      tagline: 'La sécurité, expliquée simplement',
      overview: "Vue d'ensemble", alerts: 'Alertes', timeline: 'Chronologie', riskScore: 'Score de risque', outOf: 'sur 100',
      lvl_safe: 'Sûr', lvl_caution: 'Prudence', lvl_atRisk: 'À risque', lvl_danger: 'Danger',
      hs_safe: 'Vous êtes en sécurité', ss_safe: 'Aucun problème grave ne demande votre attention.',
      hs_caution: 'Quelques points à vérifier', ss_caution: "Rien d'urgent, mais consultez les alertes ci-dessous.",
      hs_atRisk: 'Votre système demande votre attention', ss_atRisk: 'Certaines alertes pourraient causer des dégâts si elles sont ignorées.',
      hs_danger: 'Agissez maintenant — menace grave', ss_danger: 'Suivez les étapes recommandées dès que possible.',
      k_open: 'Alertes ouvertes', k_critical: 'Urgentes', k_resolved: 'Résolues', k_devices: 'Appareils surveillés',
      cat_all: 'Toutes', cat_login: 'Tentatives de connexion', cat_network: 'Réseau', cat_malware: 'Virus et logiciels malveillants', cat_vuln: 'Points faibles',
      sev_low: 'Faible', sev_medium: 'Moyen', sev_high: 'Élevé', sev_critical: 'Critique',
      q_what: "Que s'est-il passé ?", q_why: 'Pourquoi est-ce important ?', q_do: 'Que dois-je faire ?',
      explain: 'Expliquer', less: 'Voir moins', resolve: 'Marquer comme résolue', resolved: 'Résolue', technical: 'Détails techniques', readAloud: 'Écouter',
      ch_hourly: 'Alertes des 12 dernières heures', ch_severity: 'Alertes ouvertes par gravité', ch_category: 'Alertes ouvertes par type',
      liveOn: 'Démo en direct active', liveOff: 'Lancer la démo en direct', simulate: 'Simuler une attaque', reset: 'Réinitialiser la démo',
      an_title: 'Traduire une alerte technique', an_hint: "Collez une ligne de n'importe quel journal de sécurité pour obtenir une explication simple.",
      an_btn: 'Expliquer', an_unknown: "Nous n'avons pas reconnu cette alerte. Demandez à un expert informatique.", an_samples: 'Essayez un exemple :',
      language: 'Langue', noAlerts: 'Aucune alerte — tout va bien !', justNow: "à l'instant", minAgo: 'il y a {n} min', hAgo: 'il y a {n} h',
      topActions: 'Que faire maintenant', newAlert: 'Nouvelle alerte', designs: 'Tous les designs', techView: 'Vue technique', study: 'Étude utilisateurs',
      recent: 'Activité récente', footer: 'Données de démonstration — simulées à des fins de recherche.', noActions: 'Rien à faire pour le moment. Bravo !', alertsWord: 'alertes'
    }
  },

  /* ------------------------------------------------------------------
     2) Alert explanations.  t = title, w = what happened,
        y = why it matters, d = what to do (list of steps)
     ------------------------------------------------------------------ */
  alerts: {
    en: {
      brute_force: { t: 'Possible unauthorized login attempt', w: 'Someone tried to sign in to {device} {count} times using wrong passwords.', y: 'This often means someone is guessing passwords to break in. If a password is weak, they may succeed.', d: ['Check that you recognise this login activity.', 'Change the password if it is weak or used elsewhere.', 'Turn on two-step verification if available.'] },
      login_new_location: { t: 'Login from an unusual location', w: "Someone signed in to {device} successfully from {place}, a place you don't normally use.", y: 'If this wasn\'t you, someone else may know your password and have access to your files.', d: ["If it wasn't you, change the password immediately.", 'Sign out all other sessions.', 'Tell your IT contact.'] },
      port_scan: { t: 'Someone is checking your network for weak spots', w: 'An outside computer checked {count} entry points on {device} to see which ones are open.', y: 'This is often the first step before an attack. On its own it does no harm, but it shows someone is interested.', d: ['No need to panic — your firewall blocked most of it.', 'Make sure your firewall stays switched on.', 'Keep an eye out for further alerts.'] },
      smb_exposed: { t: 'File-sharing service exposed to the internet', w: '{device} received {count} connection attempts from the internet to its file-sharing service.', y: 'This service should only be used inside your office. Attackers use it to spread viruses like ransomware.', d: ['Ask IT to block file sharing from the internet.', 'Install the latest Windows updates.', 'Avoid sharing folders with "Everyone".'] },
      malware_quarantined: { t: 'Virus found and blocked', w: 'Your antivirus found a harmful file ({item}) on {device} and locked it away.', y: "The file was designed to steal information. It has been contained, so it can't run.", d: ['No action needed for the file — it is already blocked.', "Don't open attachments you weren't expecting.", 'Run a full scan to be sure.'] },
      ransomware: { t: 'Files are being locked by ransomware', w: 'A suspicious program on {device} is renaming and locking files — {count} so far.', y: 'Ransomware locks your files and demands money to unlock them. Every second counts.', d: ['Disconnect {device} from Wi-Fi or unplug the network cable now.', 'Do not pay any ransom.', 'Call your IT contact immediately.'] },
      vuln_browser: { t: 'Security update needed for {item}', w: '{item} on {device} has a known security weakness that attackers are using.', y: 'Simply visiting a harmful web page could let an attacker take control of the computer.', d: ['Update {item} to the latest version.', 'Restart the program after updating.'] },
      missing_updates: { t: 'Computer is missing security updates', w: '{device} is missing {count} important security updates.', y: 'Updates fix weaknesses that attackers already know about. An outdated computer is an easy target.', d: ['Open Windows Update and install all updates.', 'Restart the computer when asked.', 'Turn on automatic updates.'] },
      malicious_domain: { t: 'Connection to a dangerous website', w: '{device} tried to contact a website known for scams and viruses.', y: 'This can happen after clicking a fake link in an email. The website may try to steal passwords.', d: ['Think about whether you clicked a strange link recently.', 'Change your password if you typed it into a website.', 'Run an antivirus scan on {device}.'] },
      new_device: { t: 'New device joined your network', w: "A device we haven't seen before ({device}) connected to your network.", y: "Usually it's a new phone or a guest. But an unknown device could be someone using your Wi-Fi without permission.", d: ['Check if you recognise this device.', 'If not, change your Wi-Fi password.'] }
    },
    ur: {
      brute_force: { t: 'ممکنہ غیر مجاز لاگ اِن کی کوشش', w: 'کسی نے غلط پاس ورڈ کے ساتھ {device} میں {count} بار داخل ہونے کی کوشش کی۔', y: 'اس کا عام طور پر مطلب ہے کہ کوئی پاس ورڈ کا اندازہ لگا کر اندر گھسنے کی کوشش کر رہا ہے۔ اگر پاس ورڈ کمزور ہو تو وہ کامیاب ہو سکتا ہے۔', d: ['دیکھیں کہ کیا آپ اس لاگ اِن سرگرمی کو پہچانتے ہیں۔', 'اگر پاس ورڈ کمزور ہے یا کہیں اور بھی استعمال ہوتا ہے تو اسے تبدیل کریں۔', 'اگر ممکن ہو تو دو مرحلہ تصدیق (ٹو اسٹیپ ویریفکیشن) آن کریں۔'] },
      login_new_location: { t: 'غیر معمولی جگہ سے لاگ اِن', w: 'کسی نے {place} سے {device} میں کامیابی سے لاگ اِن کیا، جہاں سے آپ عام طور پر استعمال نہیں کرتے۔', y: 'اگر یہ آپ نہیں تھے تو کسی اور کو آپ کا پاس ورڈ معلوم ہو سکتا ہے اور اسے آپ کی فائلوں تک رسائی حاصل ہے۔', d: ['اگر یہ آپ نہیں تھے تو فوراً پاس ورڈ تبدیل کریں۔', 'باقی تمام سیشنز سے سائن آؤٹ کریں۔', 'اپنے آئی ٹی رابطے کو اطلاع دیں۔'] },
      port_scan: { t: 'کوئی آپ کے نیٹ ورک میں کمزوریاں تلاش کر رہا ہے', w: 'باہر کے ایک کمپیوٹر نے {device} کے {count} داخلی راستے چیک کیے کہ کون سے کھلے ہیں۔', y: 'یہ اکثر حملے سے پہلے کا پہلا قدم ہوتا ہے۔ اس سے خود کوئی نقصان نہیں ہوتا، لیکن یہ ظاہر کرتا ہے کہ کوئی دلچسپی لے رہا ہے۔', d: ['گھبرائیں نہیں — آپ کی فائر وال نے زیادہ تر کو روک دیا۔', 'یقینی بنائیں کہ فائر وال آن رہے۔', 'مزید انتباہات پر نظر رکھیں۔'] },
      smb_exposed: { t: 'فائل شیئرنگ سروس انٹرنیٹ پر کھلی ہے', w: '{device} کو انٹرنیٹ سے اس کی فائل شیئرنگ سروس پر {count} بار رابطے کی کوششیں موصول ہوئیں۔', y: 'یہ سروس صرف دفتر کے اندر استعمال ہونی چاہیے۔ حملہ آور اسے رینسم ویئر جیسے وائرس پھیلانے کے لیے استعمال کرتے ہیں۔', d: ['آئی ٹی سے کہیں کہ انٹرنیٹ سے فائل شیئرنگ بند کر دیں۔', 'ونڈوز کی تازہ ترین اپ ڈیٹس انسٹال کریں۔', 'فولڈرز کو "سب کے لیے" (Everyone) شیئر نہ کریں۔'] },
      malware_quarantined: { t: 'وائرس ملا اور روک دیا گیا', w: 'آپ کے اینٹی وائرس نے {device} پر ایک نقصان دہ فائل ({item}) پکڑی اور اسے بند کر دیا۔', y: 'یہ فائل معلومات چرانے کے لیے بنائی گئی تھی۔ اسے الگ کر دیا گیا ہے، اس لیے یہ چل نہیں سکتی۔', d: ['فائل کے لیے کچھ کرنے کی ضرورت نہیں — یہ پہلے ہی بند ہے۔', 'ایسی ای میل اٹیچمنٹ نہ کھولیں جس کی آپ کو توقع نہ ہو۔', 'تسلی کے لیے مکمل اسکین چلائیں۔'] },
      ransomware: { t: 'رینسم ویئر فائلوں کو لاک کر رہا ہے', w: '{device} پر ایک مشکوک پروگرام فائلوں کے نام بدل کر انہیں لاک کر رہا ہے — اب تک {count} فائلیں۔', y: 'رینسم ویئر آپ کی فائلیں لاک کر کے انہیں کھولنے کے لیے پیسے مانگتا ہے۔ ہر سیکنڈ اہم ہے۔', d: ['{device} کو فوراً وائی فائی سے منقطع کریں یا نیٹ ورک کیبل نکال دیں۔', 'کوئی تاوان ادا نہ کریں۔', 'فوراً اپنے آئی ٹی رابطے کو کال کریں۔'] },
      vuln_browser: { t: '{item} کے لیے سیکیورٹی اپ ڈیٹ ضروری ہے', w: '{device} پر موجود {item} میں ایک معلوم سیکیورٹی کمزوری ہے جسے حملہ آور استعمال کر رہے ہیں۔', y: 'صرف کسی نقصان دہ ویب صفحے پر جانے سے بھی حملہ آور کمپیوٹر پر قبضہ کر سکتا ہے۔', d: ['{item} کو تازہ ترین ورژن پر اپ ڈیٹ کریں۔', 'اپ ڈیٹ کے بعد پروگرام دوبارہ شروع کریں۔'] },
      missing_updates: { t: 'کمپیوٹر میں سیکیورٹی اپ ڈیٹس موجود نہیں', w: '{device} میں {count} اہم سیکیورٹی اپ ڈیٹس انسٹال نہیں ہیں۔', y: 'اپ ڈیٹس ان کمزوریوں کو ٹھیک کرتی ہیں جو حملہ آوروں کو پہلے سے معلوم ہیں۔ پرانا کمپیوٹر آسان ہدف ہوتا ہے۔', d: ['ونڈوز اپ ڈیٹ کھولیں اور تمام اپ ڈیٹس انسٹال کریں۔', 'کہنے پر کمپیوٹر ری اسٹارٹ کریں۔', 'خودکار اپ ڈیٹس آن کریں۔'] },
      malicious_domain: { t: 'خطرناک ویب سائٹ سے رابطہ', w: '{device} نے ایک ایسی ویب سائٹ سے رابطہ کرنے کی کوشش کی جو دھوکے اور وائرس کے لیے مشہور ہے۔', y: 'ایسا عام طور پر ای میل میں کسی جعلی لنک پر کلک کرنے کے بعد ہوتا ہے۔ یہ ویب سائٹ پاس ورڈ چرانے کی کوشش کر سکتی ہے۔', d: ['سوچیں کہ کیا آپ نے حال ہی میں کسی عجیب لنک پر کلک کیا تھا۔', 'اگر آپ نے کسی ویب سائٹ پر پاس ورڈ ڈالا تھا تو اسے تبدیل کریں۔', '{device} پر اینٹی وائرس اسکین چلائیں۔'] },
      new_device: { t: 'نیٹ ورک میں نیا آلہ شامل ہوا', w: 'ایک ایسا آلہ ({device}) جو پہلے کبھی نہیں دیکھا گیا، آپ کے نیٹ ورک سے جڑ گیا۔', y: 'عام طور پر یہ کوئی نیا فون یا مہمان ہوتا ہے۔ لیکن کوئی نامعلوم آلہ بغیر اجازت آپ کا وائی فائی استعمال کرنے والا بھی ہو سکتا ہے۔', d: ['دیکھیں کہ کیا آپ اس آلے کو پہچانتے ہیں۔', 'اگر نہیں، تو اپنا وائی فائی پاس ورڈ تبدیل کریں۔'] }
    },
    hi: {
      brute_force: { t: 'संभावित अनधिकृत लॉगिन प्रयास', w: 'किसी ने गलत पासवर्ड से {device} में {count} बार लॉगिन करने की कोशिश की।', y: 'इसका अक्सर मतलब होता है कि कोई पासवर्ड का अंदाज़ा लगाकर घुसने की कोशिश कर रहा है। पासवर्ड कमज़ोर हो तो वह सफल हो सकता है।', d: ['जाँचें कि क्या आप इस लॉगिन गतिविधि को पहचानते हैं।', 'अगर पासवर्ड कमज़ोर है या कहीं और भी इस्तेमाल होता है तो उसे बदलें।', 'हो सके तो टू-स्टेप वेरिफ़िकेशन चालू करें।'] },
      login_new_location: { t: 'असामान्य जगह से लॉगिन', w: 'किसी ने {place} से {device} में सफलतापूर्वक लॉगिन किया, जहाँ से आप आम तौर पर इस्तेमाल नहीं करते।', y: 'अगर यह आप नहीं थे, तो किसी और को आपका पासवर्ड पता हो सकता है और उसके पास आपकी फ़ाइलों तक पहुँच है।', d: ['अगर यह आप नहीं थे तो तुरंत पासवर्ड बदलें।', 'बाकी सभी सेशन से साइन आउट करें।', 'अपने IT संपर्क को बताएँ।'] },
      port_scan: { t: 'कोई आपके नेटवर्क में कमज़ोरियाँ ढूँढ रहा है', w: 'बाहर के एक कंप्यूटर ने {device} के {count} प्रवेश द्वार जाँचे कि कौन-से खुले हैं।', y: 'यह अक्सर हमले से पहले का पहला कदम होता है। इससे खुद कोई नुकसान नहीं होता, लेकिन पता चलता है कि कोई दिलचस्पी ले रहा है।', d: ['घबराएँ नहीं — आपके फ़ायरवॉल ने ज़्यादातर को रोक दिया।', 'सुनिश्चित करें कि फ़ायरवॉल चालू रहे।', 'आगे की चेतावनियों पर नज़र रखें।'] },
      smb_exposed: { t: 'फ़ाइल-शेयरिंग सेवा इंटरनेट पर खुली है', w: '{device} को इंटरनेट से उसकी फ़ाइल-शेयरिंग सेवा पर {count} कनेक्शन प्रयास मिले।', y: 'यह सेवा केवल ऑफ़िस के अंदर इस्तेमाल होनी चाहिए। हमलावर इसका इस्तेमाल रैनसमवेयर जैसे वायरस फैलाने के लिए करते हैं।', d: ['IT से इंटरनेट से फ़ाइल शेयरिंग ब्लॉक करने को कहें।', 'Windows के नवीनतम अपडेट इंस्टॉल करें।', 'फ़ोल्डर "Everyone" के साथ शेयर न करें।'] },
      malware_quarantined: { t: 'वायरस मिला और रोक दिया गया', w: 'आपके एंटीवायरस ने {device} पर एक हानिकारक फ़ाइल ({item}) पाई और उसे बंद कर दिया।', y: 'यह फ़ाइल जानकारी चुराने के लिए बनाई गई थी। इसे अलग कर दिया गया है, इसलिए यह चल नहीं सकती।', d: ['फ़ाइल के लिए कुछ करने की ज़रूरत नहीं — वह पहले से ब्लॉक है।', 'अनपेक्षित ईमेल अटैचमेंट न खोलें।', 'पक्का करने के लिए पूरा स्कैन चलाएँ।'] },
      ransomware: { t: 'रैनसमवेयर फ़ाइलों को लॉक कर रहा है', w: '{device} पर एक संदिग्ध प्रोग्राम फ़ाइलों के नाम बदलकर उन्हें लॉक कर रहा है — अब तक {count} फ़ाइलें।', y: 'रैनसमवेयर आपकी फ़ाइलें लॉक करके उन्हें खोलने के लिए पैसे माँगता है। हर सेकंड कीमती है।', d: ['{device} को तुरंत Wi-Fi से डिस्कनेक्ट करें या नेटवर्क केबल निकाल दें।', 'कोई फिरौती न दें।', 'तुरंत अपने IT संपर्क को कॉल करें।'] },
      vuln_browser: { t: '{item} के लिए सुरक्षा अपडेट ज़रूरी', w: '{device} पर {item} में एक ज्ञात सुरक्षा कमज़ोरी है जिसका हमलावर फ़ायदा उठा रहे हैं।', y: 'सिर्फ़ किसी हानिकारक वेब पेज पर जाने से भी हमलावर कंप्यूटर पर कब्ज़ा कर सकता है।', d: ['{item} को नवीनतम संस्करण में अपडेट करें।', 'अपडेट के बाद प्रोग्राम दोबारा शुरू करें।'] },
      missing_updates: { t: 'कंप्यूटर में सुरक्षा अपडेट नहीं हैं', w: '{device} में {count} ज़रूरी सुरक्षा अपडेट इंस्टॉल नहीं हैं।', y: 'अपडेट उन कमज़ोरियों को ठीक करते हैं जिनके बारे में हमलावर पहले से जानते हैं। पुराना कंप्यूटर आसान निशाना होता है।', d: ['Windows Update खोलें और सभी अपडेट इंस्टॉल करें।', 'कहे जाने पर कंप्यूटर रीस्टार्ट करें।', 'ऑटोमैटिक अपडेट चालू करें।'] },
      malicious_domain: { t: 'ख़तरनाक वेबसाइट से संपर्क', w: '{device} ने एक ऐसी वेबसाइट से संपर्क करने की कोशिश की जो धोखाधड़ी और वायरस के लिए जानी जाती है।', y: 'ऐसा अक्सर ईमेल में किसी नकली लिंक पर क्लिक करने के बाद होता है। यह वेबसाइट पासवर्ड चुराने की कोशिश कर सकती है।', d: ['सोचें कि क्या आपने हाल ही में किसी अजीब लिंक पर क्लिक किया था।', 'अगर आपने किसी वेबसाइट पर पासवर्ड डाला था तो उसे बदलें।', '{device} पर एंटीवायरस स्कैन चलाएँ।'] },
      new_device: { t: 'नेटवर्क में नया डिवाइस जुड़ा', w: 'एक ऐसा डिवाइस ({device}) जो पहले कभी नहीं देखा गया, आपके नेटवर्क से जुड़ा।', y: 'आम तौर पर यह कोई नया फ़ोन या मेहमान होता है। लेकिन कोई अनजान डिवाइस बिना अनुमति आपका Wi-Fi इस्तेमाल करने वाला भी हो सकता है।', d: ['जाँचें कि क्या आप इस डिवाइस को पहचानते हैं।', 'अगर नहीं, तो अपना Wi-Fi पासवर्ड बदलें।'] }
    },
    ar: {
      brute_force: { t: 'محاولة دخول غير مصرّح بها محتملة', w: 'حاول شخص ما الدخول إلى {device} {count} مرة باستخدام كلمات مرور خاطئة.', y: 'غالبًا ما يعني هذا أن شخصًا يحاول تخمين كلمة المرور للاختراق. إذا كانت كلمة المرور ضعيفة فقد ينجح.', d: ['تحقق مما إذا كنت تعرف نشاط الدخول هذا.', 'غيّر كلمة المرور إذا كانت ضعيفة أو مستخدمة في مكان آخر.', 'فعّل التحقق بخطوتين إن كان متاحًا.'] },
      login_new_location: { t: 'تسجيل دخول من موقع غير معتاد', w: 'سجّل شخص ما الدخول بنجاح إلى {device} من {place}، وهو موقع لا تستخدمه عادةً.', y: 'إذا لم تكن أنت، فقد يعرف شخص آخر كلمة مرورك ويستطيع الوصول إلى ملفاتك.', d: ['إذا لم تكن أنت، غيّر كلمة المرور فورًا.', 'سجّل الخروج من جميع الجلسات الأخرى.', 'أبلغ مسؤول تقنية المعلومات.'] },
      port_scan: { t: 'شخص ما يفحص شبكتك بحثًا عن نقاط ضعف', w: 'قام جهاز خارجي بفحص {count} منفذ دخول على {device} لمعرفة المفتوح منها.', y: 'غالبًا ما تكون هذه الخطوة الأولى قبل الهجوم. لا تُسبب ضررًا بحد ذاتها، لكنها تُظهر أن أحدًا مهتم بك.', d: ['لا داعي للقلق — جدار الحماية منع معظمها.', 'تأكد من بقاء جدار الحماية مفعّلًا.', 'راقب أي تنبيهات إضافية.'] },
      smb_exposed: { t: 'خدمة مشاركة الملفات مكشوفة على الإنترنت', w: 'تلقّى {device} عدد {count} محاولة اتصال من الإنترنت بخدمة مشاركة الملفات.', y: 'يجب استخدام هذه الخدمة داخل المكتب فقط. يستغلها المهاجمون لنشر فيروسات مثل برامج الفدية.', d: ['اطلب من فريق تقنية المعلومات حظر مشاركة الملفات من الإنترنت.', 'ثبّت آخر تحديثات ويندوز.', 'لا تشارك المجلدات مع "الجميع".'] },
      malware_quarantined: { t: 'تم العثور على فيروس وحظره', w: 'اكتشف برنامج مكافحة الفيروسات ملفًا ضارًا ({item}) على {device} وقام بعزله.', y: 'صُمم هذا الملف لسرقة المعلومات. تم عزله، لذا لا يمكنه العمل.', d: ['لا حاجة لأي إجراء بخصوص الملف — فهو محظور بالفعل.', 'لا تفتح مرفقات لم تكن تتوقعها.', 'شغّل فحصًا كاملًا للتأكد.'] },
      ransomware: { t: 'برنامج فدية يقفل الملفات', w: 'برنامج مشبوه على {device} يعيد تسمية الملفات ويقفلها — {count} ملفًا حتى الآن.', y: 'تقفل برامج الفدية ملفاتك وتطلب المال لفتحها. كل ثانية مهمة.', d: ['افصل {device} عن شبكة Wi-Fi أو انزع كابل الشبكة الآن.', 'لا تدفع أي فدية.', 'اتصل بمسؤول تقنية المعلومات فورًا.'] },
      vuln_browser: { t: 'مطلوب تحديث أمني لـ {item}', w: 'يحتوي {item} على {device} على ثغرة أمنية معروفة يستغلها المهاجمون.', y: 'مجرد زيارة صفحة ويب ضارة قد تسمح للمهاجم بالسيطرة على الجهاز.', d: ['حدّث {item} إلى أحدث إصدار.', 'أعد تشغيل البرنامج بعد التحديث.'] },
      missing_updates: { t: 'الجهاز تنقصه تحديثات أمنية', w: 'ينقص {device} عدد {count} من التحديثات الأمنية المهمة.', y: 'تُصلح التحديثات ثغرات يعرفها المهاجمون مسبقًا. الجهاز غير المحدّث هدف سهل.', d: ['افتح Windows Update وثبّت جميع التحديثات.', 'أعد تشغيل الجهاز عند الطلب.', 'فعّل التحديثات التلقائية.'] },
      malicious_domain: { t: 'اتصال بموقع ويب خطير', w: 'حاول {device} الاتصال بموقع معروف بالاحتيال والفيروسات.', y: 'يحدث هذا عادةً بعد النقر على رابط مزيف في بريد إلكتروني. قد يحاول الموقع سرقة كلمات المرور.', d: ['تذكّر ما إذا كنت قد نقرت على رابط غريب مؤخرًا.', 'غيّر كلمة المرور إذا أدخلتها في أي موقع.', 'شغّل فحصًا لمكافحة الفيروسات على {device}.'] },
      new_device: { t: 'انضم جهاز جديد إلى شبكتك', w: 'اتصل بشبكتك جهاز لم نره من قبل ({device}).', y: 'عادةً ما يكون هاتفًا جديدًا أو ضيفًا، لكن الجهاز المجهول قد يكون شخصًا يستخدم شبكتك دون إذن.', d: ['تحقق مما إذا كنت تعرف هذا الجهاز.', 'إذا لم تعرفه، غيّر كلمة مرور Wi-Fi.'] }
    },
    es: {
      brute_force: { t: 'Posible intento de acceso no autorizado', w: 'Alguien intentó entrar en {device} {count} veces con contraseñas incorrectas.', y: 'Esto suele significar que alguien intenta adivinar la contraseña para entrar. Si la contraseña es débil, podría lograrlo.', d: ['Comprueba si reconoces esta actividad de inicio de sesión.', 'Cambia la contraseña si es débil o la usas en otros sitios.', 'Activa la verificación en dos pasos si está disponible.'] },
      login_new_location: { t: 'Inicio de sesión desde un lugar inusual', w: 'Alguien inició sesión correctamente en {device} desde {place}, un lugar que normalmente no usas.', y: 'Si no fuiste tú, otra persona podría conocer tu contraseña y tener acceso a tus archivos.', d: ['Si no fuiste tú, cambia la contraseña de inmediato.', 'Cierra todas las demás sesiones.', 'Avisa a tu contacto de informática.'] },
      port_scan: { t: 'Alguien está buscando puntos débiles en tu red', w: 'Un ordenador externo comprobó {count} puntos de entrada de {device} para ver cuáles están abiertos.', y: 'Suele ser el primer paso antes de un ataque. Por sí solo no causa daño, pero muestra que alguien está interesado.', d: ['No te alarmes: el cortafuegos bloqueó casi todo.', 'Asegúrate de que el cortafuegos siga activado.', 'Presta atención a nuevas alertas.'] },
      smb_exposed: { t: 'Servicio de archivos compartidos expuesto a Internet', w: '{device} recibió {count} intentos de conexión desde Internet a su servicio de archivos compartidos.', y: 'Este servicio solo debe usarse dentro de la oficina. Los atacantes lo usan para propagar virus como el ransomware.', d: ['Pide a informática que bloquee el uso compartido desde Internet.', 'Instala las últimas actualizaciones de Windows.', 'No compartas carpetas con "Todos".'] },
      malware_quarantined: { t: 'Virus encontrado y bloqueado', w: 'Tu antivirus encontró un archivo dañino ({item}) en {device} y lo aisló.', y: 'El archivo estaba diseñado para robar información. Ha sido contenido, así que no puede ejecutarse.', d: ['No hace falta hacer nada con el archivo: ya está bloqueado.', 'No abras adjuntos que no esperabas.', 'Haz un análisis completo para asegurarte.'] },
      ransomware: { t: 'Un ransomware está bloqueando archivos', w: 'Un programa sospechoso en {device} está renombrando y bloqueando archivos: {count} hasta ahora.', y: 'El ransomware bloquea tus archivos y pide dinero para desbloquearlos. Cada segundo cuenta.', d: ['Desconecta {device} del Wi-Fi o quita el cable de red ahora.', 'No pagues ningún rescate.', 'Llama a tu contacto de informática de inmediato.'] },
      vuln_browser: { t: 'Se necesita una actualización de seguridad para {item}', w: '{item} en {device} tiene un fallo de seguridad conocido que los atacantes están aprovechando.', y: 'Con solo visitar una página web maliciosa, un atacante podría tomar el control del equipo.', d: ['Actualiza {item} a la última versión.', 'Reinicia el programa después de actualizar.'] },
      missing_updates: { t: 'Al equipo le faltan actualizaciones de seguridad', w: 'A {device} le faltan {count} actualizaciones de seguridad importantes.', y: 'Las actualizaciones corrigen fallos que los atacantes ya conocen. Un equipo desactualizado es un blanco fácil.', d: ['Abre Windows Update e instala todas las actualizaciones.', 'Reinicia el equipo cuando te lo pida.', 'Activa las actualizaciones automáticas.'] },
      malicious_domain: { t: 'Conexión a un sitio web peligroso', w: '{device} intentó conectarse a un sitio web conocido por estafas y virus.', y: 'Suele ocurrir tras hacer clic en un enlace falso de un correo. El sitio puede intentar robar contraseñas.', d: ['Piensa si has hecho clic en algún enlace extraño recientemente.', 'Cambia tu contraseña si la escribiste en algún sitio web.', 'Analiza {device} con el antivirus.'] },
      new_device: { t: 'Un dispositivo nuevo se conectó a tu red', w: 'Un dispositivo que no habíamos visto antes ({device}) se conectó a tu red.', y: 'Normalmente es un teléfono nuevo o un invitado, pero un dispositivo desconocido podría ser alguien usando tu Wi-Fi sin permiso.', d: ['Comprueba si reconoces este dispositivo.', 'Si no, cambia la contraseña del Wi-Fi.'] }
    },
    fr: {
      brute_force: { t: 'Tentative de connexion non autorisée possible', w: "Quelqu'un a essayé de se connecter à {device} {count} fois avec de mauvais mots de passe.", y: "Cela signifie souvent que quelqu'un essaie de deviner le mot de passe pour entrer. S'il est faible, il pourrait réussir.", d: ['Vérifiez si vous reconnaissez cette activité de connexion.', "Changez le mot de passe s'il est faible ou réutilisé.", 'Activez la validation en deux étapes si possible.'] },
      login_new_location: { t: 'Connexion depuis un lieu inhabituel', w: "Quelqu'un s'est connecté avec succès à {device} depuis {place}, un lieu que vous n'utilisez pas d'habitude.", y: "Si ce n'était pas vous, quelqu'un d'autre connaît peut-être votre mot de passe et a accès à vos fichiers.", d: ["Si ce n'était pas vous, changez immédiatement le mot de passe.", 'Déconnectez toutes les autres sessions.', 'Prévenez votre contact informatique.'] },
      port_scan: { t: "Quelqu'un cherche des points faibles sur votre réseau", w: "Un ordinateur extérieur a testé {count} points d'entrée de {device} pour voir lesquels sont ouverts.", y: "C'est souvent la première étape avant une attaque. Ce n'est pas dangereux en soi, mais cela montre que quelqu'un s'intéresse à vous.", d: ["Pas de panique : votre pare-feu a bloqué l'essentiel.", 'Assurez-vous que le pare-feu reste activé.', 'Surveillez les prochaines alertes.'] },
      smb_exposed: { t: 'Service de partage de fichiers exposé sur Internet', w: '{device} a reçu {count} tentatives de connexion depuis Internet vers son service de partage de fichiers.', y: "Ce service ne devrait être utilisé qu'au bureau. Les attaquants s'en servent pour propager des virus comme les rançongiciels.", d: ["Demandez à l'informatique de bloquer le partage depuis Internet.", 'Installez les dernières mises à jour Windows.', 'Ne partagez pas de dossiers avec « Tout le monde ».'] },
      malware_quarantined: { t: 'Virus détecté et bloqué', w: "Votre antivirus a trouvé un fichier dangereux ({item}) sur {device} et l'a mis en quarantaine.", y: 'Ce fichier était conçu pour voler des informations. Il est isolé et ne peut donc pas s\'exécuter.', d: ['Rien à faire pour le fichier : il est déjà bloqué.', "N'ouvrez pas les pièces jointes inattendues.", 'Lancez une analyse complète par précaution.'] },
      ransomware: { t: 'Un rançongiciel verrouille des fichiers', w: "Un programme suspect sur {device} renomme et verrouille des fichiers — {count} jusqu'à présent.", y: "Un rançongiciel verrouille vos fichiers et exige de l'argent pour les débloquer. Chaque seconde compte.", d: ['Débranchez {device} du Wi-Fi ou retirez le câble réseau maintenant.', 'Ne payez aucune rançon.', 'Appelez immédiatement votre contact informatique.'] },
      vuln_browser: { t: 'Mise à jour de sécurité nécessaire pour {item}', w: '{item} sur {device} présente une faille de sécurité connue que des attaquants exploitent.', y: "Le simple fait de visiter une page web piégée pourrait permettre à un attaquant de prendre le contrôle de l'ordinateur.", d: ['Mettez {item} à jour vers la dernière version.', 'Redémarrez le programme après la mise à jour.'] },
      missing_updates: { t: 'Il manque des mises à jour de sécurité', w: 'Il manque {count} mises à jour de sécurité importantes sur {device}.', y: 'Les mises à jour corrigent des failles que les attaquants connaissent déjà. Un ordinateur non à jour est une cible facile.', d: ['Ouvrez Windows Update et installez toutes les mises à jour.', "Redémarrez l'ordinateur lorsqu'il le demande.", 'Activez les mises à jour automatiques.'] },
      malicious_domain: { t: 'Connexion à un site web dangereux', w: '{device} a tenté de contacter un site connu pour ses arnaques et ses virus.', y: "Cela arrive souvent après un clic sur un faux lien dans un e-mail. Le site peut essayer de voler des mots de passe.", d: ['Demandez-vous si vous avez cliqué récemment sur un lien étrange.', "Changez votre mot de passe si vous l'avez saisi sur un site.", 'Lancez une analyse antivirus sur {device}.'] },
      new_device: { t: 'Un nouvel appareil a rejoint votre réseau', w: "Un appareil jamais vu auparavant ({device}) s'est connecté à votre réseau.", y: "C'est souvent un nouveau téléphone ou un invité, mais un appareil inconnu peut aussi être quelqu'un qui utilise votre Wi-Fi sans autorisation.", d: ['Vérifiez si vous reconnaissez cet appareil.', 'Sinon, changez le mot de passe du Wi-Fi.'] }
    }
  }
};
