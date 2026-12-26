// Destination content — presentation lives in the page components.
// Images are local assets; missing files fall back to a graceful placeholder.
export const DESTINATION_CATEGORIES = [
  'Historical',
  'Coastal',
  'Nature & Oases',
  'Cultural',
  'Modern Cities',
]

export const destinations = [
  {
    id: 'cairo',
    name: 'Cairo',
    nameAr: 'القاهرة',
    location: 'Giza Governorate, Egypt',
    locationAr: 'محافظة الجيزة، مصر',
    category: 'Historical',
    cardImage: '/images/destinations/giza.jpg',
    heroImage: '/images/hero/hero-pyramids.jpg',
    description:
      'The capital of Egypt and the heart of the ancient world. Explore the Great Pyramids of Giza, the Sphinx, and the world’s greatest museum treasures.',
    descriptionAr:
      'عاصمة مصر وقلب العالم القديم. استكشف أهرامات الجيزة العظيمة وأبو الهول وأعظم كنوز المتاحف في العالم.',
    about:
      'Cairo is where millennia of history meet a living, breathing metropolis. From the shadow of the Great Pyramid at Giza to the lantern-lit lanes of Khan el-Khalili, the city layers pharaonic monuments, Coptic and Islamic heritage, and modern Egyptian life into one unforgettable destination. It is the natural starting point for any journey through Egypt.',
    aboutAr:
      'القاهرة هي المكان الذي تلتقي فيه آلاف السنين من التاريخ مع مدينة نابضة بالحياة. من ظل الهرم الأكبر في الجيزة إلى أزقة خان الخليلي المضاءة بالفوانيس، تدمج المدينة بين الآثار الفرعونية والتراث القبطي والإسلامي والحياة المصرية المعاصرة في وجهة واحدة لا تُنسى. وهي نقطة البداية الطبيعية لأي رحلة في مصر.',
    attractions: [
      {
        name: 'Great Pyramids of Giza',
        nameAr: 'أهرامات الجيزة الكبرى',
        description:
          'The last surviving Wonder of the Ancient World — three colossal pyramids and the Great Sphinx on the Giza plateau.',
        descriptionAr:
          'آخر عجائب الدنيا السبع الباقية على قيد الحياة — ثلاثة أهرامات عملاقة وأبو الهول على هضبة الجيزة.',
        image: '/images/trips/giza-pyramids-sphinx.jpg',
      },
      {
        name: 'Grand Egyptian Museum',
        nameAr: 'المتحف المصري الكبير',
        description:
          'Home to the world’s most comprehensive collection of pharaonic antiquities, including the treasures of Tutankhamun.',
        descriptionAr:
          'يضم أضخم مجموعة في العالم من الآثار الفرعونية، بما في ذلك كنوز توت عنخ آمون.',
        image: '/images/trips/grand-egyptian-museum.jpg',
      },
      {
        name: 'Egyptian Museum (Tahrir)',
        nameAr: 'المتحف المصري (التحرير)',
        description:
          'The historic museum in central Cairo housing more than 120,000 ancient Egyptian artifacts.',
        descriptionAr:
          'المتحف التاريخي في وسط القاهرة الذي يضم أكثر من ١٢٠ ألف قطعة أثرية مصرية قديمة.',
        image: '/images/trips/national-museum-old-cairo.jpg',
      },
      {
        name: 'Khan el-Khalili',
        nameAr: 'خان الخليلي',
        description:
          'A centuries-old bazaar of lanterns, spices, and craftsmanship — the beating heart of old Cairo.',
        descriptionAr:
          'سوق عريق يرجع تاريخه لقرون من الفوانيس والتوابل والحرف اليدوية — قلب القاهرة القديمة النابض.',
        image: '/images/trips/pyramids-cairo-overnight.jpg',
      },
    ],
    activities: [
      {
        title: 'Pyramids & Sphinx Tour',
        titleAr: 'جولة الأهرامات وأبو الهول',
        description:
          'Explore the Giza necropolis with a knowledgeable guide, from the Great Pyramid to the panoramic viewpoint.',
        descriptionAr:
          'استكشف مقبرة الجيزة مع مرشد خبير، من الهرم الأكبر إلى نقطة المشاهدة البانورامية.',
      },
      {
        title: 'Museum Visits',
        titleAr: 'زيارات المتاحف',
        description:
          'Spend a day among pharaonic treasures at the Grand Egyptian Museum and the Egyptian Museum.',
        descriptionAr:
          'اقضِ يومًا بين الكنوز الفرعونية في المتحف المصري الكبير والمتحف المصري.',
      },
      {
        title: 'Old Cairo Walking Tour',
        titleAr: 'جولة مشي في القاهرة القديمة',
        description:
          'Wander Coptic Cairo, Islamic monuments, and the bustling lanes of Khan el-Khalili.',
        descriptionAr:
          'تجول في القاهرة القبطية والمعالم الإسلامية وأزقة خان الخليلي النابضة بالحياة.',
      },
      {
        title: 'Nile Dinner Cruise',
        titleAr: 'عشاء كروز على النيل',
        description:
          'Enjoy a traditional dinner cruise with views of Cairo’s illuminated skyline.',
        descriptionAr:
          'استمتع بعشاء كروز تقليدي مع إطلالات على أفق القاهرة المضاءة.',
      },
    ],
    bestTime:
      'October to April offers the most comfortable weather for exploring Cairo’s outdoor monuments. Summers are very hot, so plan museum visits for midday and pyramid trips for early morning.',
    bestTimeAr:
      'من أكتوبر إلى أبريل يكون الطقس الأكثر اعتدالًا لاستكشاف معالم القاهرة المكشوفة. الصيف حار جدًا، لذا خطط لزيارات المتاحف في منتصف النهار وجولات الأهرامات في الصباح الباكر.',
    gallery: [
      '/images/destinations/giza.jpg',
      '/images/hero/hero-pyramids.jpg',
      '/images/trips/giza-pyramids-sphinx.jpg',
      '/images/trips/grand-egyptian-museum.jpg',
      '/images/trips/pyramids-cairo-overnight.jpg',
      '/images/trips/national-museum-old-cairo.jpg',
    ],
    relatedTrips: ['pyramids-overnight', 'classic-egypt-tour', 'grand-egyptian-museum'],
  },
  {
    id: 'luxor',
    name: 'Luxor',
    nameAr: 'الأقصر',
    location: 'Upper Egypt',
    locationAr: 'صعيد مصر',
    category: 'Historical',
    cardImage: '/images/destinations/luxor.jpg',
    heroImage: '/images/hero/hero-luxor.jpg',
    description:
      'Often called the world’s greatest open-air museum, Luxor is home to Karnak and Luxor temples, the Valley of the Kings, and the legacy of ancient Thebes.',
    descriptionAr:
      'تُلقب غالبًا بأنها أعظم متحف مفتوح في العالم، فالأقصر موطن معبدي الكرنك والأقصر ووادي الملوك وإرث طيبة القديمة.',
    about:
      'Luxor was ancient Thebes — Egypt’s religious and political capital for centuries. Nearly every corner reveals a temple, tomb, or colossi: the massive statues of Memnon, the hypostyle halls of Karnak, and the painted tombs of the Valley of the Kings. A Nile journey through Luxor is one of Egypt’s signature experiences.',
    aboutAr:
      'كانت الأقصر هي طيبة القديمة — العاصمة الدينية والسياسية لمصر لقرون. يكاد كل ركن يكشف عن معبد أو مقبرة أو تماثيل عملاقة: تمثالا ممنون، وقاعات الكرنك ذات الأعمدة، والمقابر المرسومة في وادي الملوك. والرحلة النيلية عبر الأقصر من أبرز التجارب التي تشتهر بها مصر.',
    attractions: [
      {
        name: 'Karnak Temple Complex',
        nameAr: 'مجمع معبد الكرنك',
        description:
          'One of the largest religious complexes ever built, with towering columns and sacred lakes.',
        descriptionAr:
          'أحد أكبر المجمعات الدينية التي بُنيت على الإطلاق، بأعمدته الشاهقة وبحيراته المقدسة.',
        image: '/images/trips/luxor-ancient-wonders.jpg',
      },
      {
        name: 'Valley of the Kings',
        nameAr: 'وادي الملوك',
        description:
          'The burial ground of Egypt’s pharaohs, home to lavishly decorated tombs including Tutankhamun’s.',
        descriptionAr:
          'مدفن ملوك مصر الفرعونية، ويضم مقابر مزخرفة فاخرة منها مقبرة توت عنخ آمون.',
        image: '/images/hero/hero-luxor.jpg',
      },
      {
        name: 'Luxor Temple',
        nameAr: 'معبد الأقصر',
        description:
          'A beautifully preserved temple on the east bank, especially atmospheric at night.',
        descriptionAr:
          'معبد محفوظ بشكل جميل على الضفة الشرقية، وأجواؤه ساحرة بشكل خاص في الليل.',
        image: '/images/travel-moments/magic-of-the-nile.jpg',
      },
      {
        name: 'Colossi of Memnon',
        nameAr: 'تمثالا ممنون',
        description:
          'Two massive seated statues guarding the western approach to Luxor.',
        descriptionAr:
          'تمثالان عملاقان جالسان يحرسان المدخل الغربي للأقصر.',
        image: '/images/destinations/luxor.jpg',
      },
    ],
    activities: [
      {
        title: 'West Bank Tombs Tour',
        titleAr: 'جولة مقابر الضفة الغربية',
        description:
          'Visit the Valley of the Kings, Hatshepsut’s temple, and the Colossi of Memnon.',
        descriptionAr:
          'زر وادي الملوك ومعبد حتشبسوت وتمثالي ممنون.',
      },
      {
        title: 'Karnak & Luxor Temples',
        titleAr: 'معبدا الكرنك والأقصر',
        description:
          'Walk through two of Egypt’s greatest temple complexes on the east bank.',
        descriptionAr:
          'تجول في أكبر مجمعي معابد في مصر على الضفة الشرقية.',
      },
      {
        title: 'Nile Cruise',
        titleAr: 'كروز على النيل',
        description:
          'Sail between Luxor and Aswan aboard a traditional dahabiya or cruise ship.',
        descriptionAr:
          'أبحر بين الأقصر وأسوان على متن مركب dahabiya تقليدي أو سفينة كروز.',
      },
      {
        title: 'Hot Air Balloon Ride',
        titleAr: 'رحلة منطاد',
        description:
          'Watch the sunrise over the Theban temples and mountains from above.',
        descriptionAr:
          'شاهد شروق الشمس فوق معابد طيبة والجبال من الأعلى.',
      },
    ],
    bestTime:
      'October through April is ideal, with warm days and cool evenings. Summer temperatures can be extreme, so schedule temple visits early in the morning.',
    bestTimeAr:
      'من أكتوبر إلى أبريل هو الوقت المثالي، بأيام دافئة وأمسيات معتدلة. قد تكون درجات الحرارة صيفًا شديدة، لذا خطط لزيارات المعابد في الصباح الباكر.',
    gallery: [
      '/images/destinations/luxor.jpg',
      '/images/hero/hero-luxor.jpg',
      '/images/trips/luxor-ancient-wonders.jpg',
      '/images/travel-moments/magic-of-the-nile.jpg',
    ],
    relatedTrips: ['nile-cruise-luxor', 'luxor-ancient-wonders'],
  },
  {
    id: 'aswan',
    name: 'Aswan',
    nameAr: 'أسوان',
    location: 'Upper Egypt',
    locationAr: 'صعيد مصر',
    category: 'Cultural',
    cardImage: '/images/destinations/aswan.jpg',
    heroImage: '/images/hero/hero-aswan.jpg',
    description:
      'Egypt’s sunniest city, set on the Nile. Visit the High Dam, Philae Temple, the Unfinished Obelisk, and sail a felucca among the islands.',
    descriptionAr:
      'أشمس مدن مصر، تقع على ضفاف النيل. زر السد العالي ومعبد فيلة والأوزيل غير المكتمل وأبحر بفلوكة بين الجزر.',
    about:
      'Aswan is where the Nile slows and Egypt softens into Nubian hospitality. The city pairs colossal ancient monuments — Philae Temple, the Unfinished Obelisk, Abu Simbel nearby — with a slower pace of life: felucca sails at sunset, Nubian villages, and some of the country’s warmest welcomes.',
    aboutAr:
      'أسوان هي المكان الذي يهدأ فيه النيل وتلين فيه مصر في ضيافة نوبية. تجمع المدينة بين الآثار القديمة العملاقة — معبد فيلة والأوزيل غير المكتمل وأبو سمبل القريبة — وإيقاع حياة أهدأ: أبحر الفلوكة عند الغروب، والقرى النوبية، وأدفأ الترحيبات في البلاد.',
    attractions: [
      {
        name: 'Philae Temple',
        nameAr: 'معبد فيلة',
        description:
          'A beautifully preserved temple complex on Agilkia Island, dedicated to the goddess Isis.',
        descriptionAr:
          'مجمع معابد محفوظ بشكل جميل على جزيرة أجيله، مخصص للآلهة إيزيس.',
        image: '/images/hero/hero-aswan.jpg',
      },
      {
        name: 'Abu Simbel',
        nameAr: 'أبو سمبل',
        description:
          'Ramses II’s colossal rock-cut temples, relocated stone by stone above Lake Nasser.',
        descriptionAr:
          'معابدا رمسيس الثاني الصخريان العملاقان، نُقلا حجراً بحجر فوق بحيرة ناصر.',
        image: '/images/trips/abu-simbel-discovery.jpg',
      },
      {
        name: 'Aswan High Dam',
        nameAr: 'السد العالي',
        description:
          'The engineering giant that created Lake Nasser and transformed Egypt’s agriculture.',
        descriptionAr:
          'العملاق الهندسي الذي أنشأ بحيرة ناصر وحوّل الزراعة في مصر.',
        image: '/images/destinations/aswan.jpg',
      },
      {
        name: 'Unfinished Obelisk',
        nameAr: 'الأوزيل غير المكتمل',
        description:
          'A massive granite obelisk still attached to the quarry bed, showing how the ancients worked.',
        descriptionAr:
          'أوزيل جرانيت عملاق ما زال ملتصقًا بصخر المحجر، يوضح كيف عمل القدماء.',
        image: '/images/travel-moments/magic-of-the-nile.jpg',
      },
    ],
    activities: [
      {
        title: 'Felucca Sailing',
        titleAr: 'الإبحار بالفلوكة',
        description:
          'Drift down the Nile at sunset among the islands, with tea and Nubian hospitality.',
        descriptionAr:
          'انجرف مع النيل عند الغروب بين الجزر، مع الشاي والضيافة النوبية.',
      },
      {
        title: 'Abu Simbel Day Trip',
        titleAr: 'رحلة يومية إلى أبو سمبل',
        description:
          'Fly or drive south to Ramses II’s temples and the sound-and-light show.',
        descriptionAr:
          'سافر جوًا أو برًا إلى معابدي رمسيس الثاني وعرض الصوت والضوء.',
      },
      {
        title: 'Nubian Village Visit',
        titleAr: 'زيارة قرية نوبية',
        description:
          'Meet Nubian families, taste traditional cuisine, and learn local crafts.',
        descriptionAr:
          'تعرف على عائلات نوبية وتذوق المطبخ التقليدي وتعلم الحرف المحلية.',
      },
      {
        title: 'Nile Corniche Walk',
        titleAr: 'نزهة على كورنيش النيل',
        description:
          'Walk the riverside promenade as feluccas glide past the desert skyline.',
        descriptionAr:
          'تمشَّ على كورنيش النهر بينما تنزلق الفلوكات أمام أفق الصحراء.',
      },
    ],
    bestTime:
      'Year-round sunshine makes Aswan a winter escape, but October to April offers the most comfortable temperatures for sightseeing.',
    bestTimeAr:
      'تمنح أشعة الشمس على مدار العام أسوان وجهة مثالية للهروب من شتاء الشمال، لكن من أكتوبر إلى أبريل تكون درجات الحرارة الأكثر اعتدالًا لمشاهدة المعالم.',
    gallery: [
      '/images/destinations/aswan.jpg',
      '/images/hero/hero-aswan.jpg',
      '/images/trips/abu-simbel-discovery.jpg',
      '/images/travel-moments/magic-of-the-nile.jpg',
    ],
    relatedTrips: ['abu-simbel-discovery', 'nile-cruise-luxor'],
  },
  {
    id: 'hurghada',
    name: 'Hurghada',
    nameAr: 'الغردقة',
    location: 'Red Sea Coast, Egypt',
    locationAr: 'ساحل البحر الأحمر، مصر',
    category: 'Coastal',
    cardImage: '/images/destinations/red-sea.jpg',
    heroImage: '/images/trips/hurghada-beach-escape.jpg',
    description:
      'A vibrant resort town on the Red Sea, famous for world-class diving, coral reefs, and lively marina nightlife.',
    descriptionAr:
      'مدينة منتجع نابضة على البحر الأحمر، مشهورة بالغوص عالم المستوى والشعاب المرجانية وحياة المارينا الصاخبة.',
    about:
      'Hurghada is Egypt’s Red Sea capital — a long coastal strip of white-sand beaches, turquoise lagoons, and coral gardens minutes from shore. Above water it offers marina promenades and desert excursions; below, some of the Red Sea’s healthiest reefs wait for divers and snorkelers.',
    aboutAr:
      'الغردقة هي عاصمة البحر الأحمر في مصر — شريط ساحلي طويل من شواطئ الرمل الأبيض والبحيرات الفيروزية وحدائق المرجان على بُعد دقائق من الشاطئ. فوق الماء تقدم ممشى المارينا ورحلات صحراوية، وتحت الماء تنتظر بعض من أصحّ شعاب البحر الأحمر للغطاسين والسباحين.',
    attractions: [
      {
        name: 'Hurghada Marina',
        nameAr: 'مارينا الغردقة',
        description:
          'A buzzing waterfront of yachts, cafés, and restaurants along the harbor.',
        descriptionAr:
          'واجهة بحرية نابضة بالقوارب والكافيهات والمطاعم على طول الميناء.',
        image: '/images/trips/hurghada-beach-escape.jpg',
      },
      {
        name: 'Giftun Island',
        nameAr: 'جزيرة جيفتون',
        description:
          'A protected island sanctuary with powder beaches and exceptional snorkeling.',
        descriptionAr:
          'جزيرة محمية شاسعة شواطئها وبجودة غوص استثنائية.',
        image: '/images/destinations/red-sea.jpg',
      },
      {
        name: 'Red Sea Coral Reefs',
        nameAr: 'شعاب البحر الأحمر المرجانية',
        description:
          'House reefs accessible directly from the beach, teeming with marine life.',
        descriptionAr:
          'شعاب قريبة يمكن الوصول إليها مباشرة من الشاطئ، تزخر بالحياة البحرية.',
        image: '/images/hero/hero-red-sea.jpg',
      },
      {
        name: 'El Gouna Day Trip',
        nameAr: 'رحلة يومية إلى الجونة',
        description:
          'A nearby lagoon town of lagoons, golf, and Venetian-style canals.',
        descriptionAr:
          'مدينة بحيرات قريبة تتميز بالبحيرات الخلابة والجولف وقنوات على الطراز الفينيسي.',
        image: '/images/travel-moments/red-sea-escapes.jpg',
      },
    ],
    activities: [
      {
        title: 'Scuba Diving & Snorkeling',
        titleAr: 'الغوص والسباحة بالسنوركل',
        description:
          'Explore coral gardens and wrecks with certified dive centers along the coast.',
        descriptionAr:
          'استكشف حدائق المرجان والسفن الغارقة مع مراكز غوص معتمدة على طول الساحل.',
      },
      {
        title: 'Desert Safari',
        titleAr: 'رحلة سفاري صحراوية',
        description:
          'Quad-bike through the Eastern Desert to Bedouin camps under the stars.',
        descriptionAr:
          'قد جولة بأربع عجلات عبر الصحراء الشرقية إلى مخيمات بدوية تحت النجوم.',
      },
      {
        title: 'Glass-Bottom Boat',
        titleAr: 'قارب القاع الزجاجي',
        description:
          'A family-friendly way to see reefs without getting wet.',
        descriptionAr:
          'طريقة مناسبة للعائلات لرؤية الشعاب المرجانية دون بلل.',
      },
      {
        title: 'Marina Evenings',
        titleAr: 'أمسيات المارينا',
        description:
          'Stroll the promenade for seafood, shisha, and sunset views.',
        descriptionAr:
          'تمشَّ في الممشى لتناول المأكولات البحرية والأركيلة والاستمتاع بغروب الشمس.',
      },
    ],
    bestTime:
      'The Red Sea is swimmable year-round, but March to May and September to November offer the calmest seas and most pleasant temperatures.',
    bestTimeAr:
      'يمكن السباحة في البحر الأحمر على مدار العام، لكن من مارس إلى مايو ومن سبتمبر إلى نوفمبر تكون البحار أكثر هدوءًا ودرجات الحرارة ألطف.',
    gallery: [
      '/images/destinations/red-sea.jpg',
      '/images/trips/hurghada-beach-escape.jpg',
      '/images/hero/hero-red-sea.jpg',
      '/images/travel-moments/red-sea-escapes.jpg',
      '/images/experiences/beaches-relaxation.jpg',
    ],
    relatedTrips: ['red-sea-beach-holiday'],
  },
  {
    id: 'sharm-el-sheikh',
    name: 'Sharm El Sheikh',
    nameAr: 'شرم الشيخ',
    location: 'South Sinai, Egypt',
    locationAr: 'جنوب سيناء، مصر',
    category: 'Coastal',
    cardImage: '/images/hero/hero-red-sea.jpg',
    heroImage: '/images/travel-moments/red-sea-escapes.jpg',
    description:
      'A premier Red Sea resort at the tip of the Sinai Peninsula, offering pristine beaches, Ras Mohammed National Park, and Naama Bay.',
    descriptionAr:
      'منتجع بحر أحمر فاخر في طرف شبه جزيرة سيناء، يتميز بشواطئ خلابة ومتنزه رأس محمد الوطني وخليج نعمة.',
    about:
      'Sharm El Sheikh sits where the Gulf of Aqaba meets the Strait of Tiran — one of the world’s top diving destinations. Ras Mohammed National Park protects some of the Red Sea’s richest marine life, while Naama Bay and the Marina offer polished resort living between the reef and the desert.',
    aboutAr:
      'تقع شرم الشيخ حيث يلتقي خليج العقبة بمضيق تيران — أحد أفضل وجهات الغوص في العالم. يحمي متحف رأس محمد الوطني بعضًا من أغنى الحياة البحرية في البحر الأحمر، بينما تقدم خليج نعمة والمارينا نمط حياة منتجعات راقية بين الشعاب والصحراء.',
    attractions: [
      {
        name: 'Ras Mohammed National Park',
        nameAr: 'متنزه رأس محمد الوطني',
        description:
          'Protected reefs, mangroves, and dramatic cliffs at Sinai’s southern tip.',
        descriptionAr:
          'شعاب محمية وأحراج قرمبية ومنحدرات درامية في أقصى جنوب سيناء.',
        image: '/images/travel-moments/red-sea-escapes.jpg',
      },
      {
        name: 'Naama Bay',
        nameAr: 'خليج نعمة',
        description:
          'The resort’s heart — a curved bay of hotels, restaurants, and lively nightlife.',
        descriptionAr:
          'قلب المنتجع — خليج منحنٍ تحيط به الفنادق والمطاعم وحياة ليلية صاخبة.',
        image: '/images/experiences/beaches-relaxation.jpg',
      },
      {
        name: 'Strait of Tiran Dive Sites',
        nameAr: 'مواقع غوص مضيق تيران',
        description:
          'World-famous reefs like Gordon Reef and Jackson Reef teeming with sharks and pelagics.',
        descriptionAr:
          'شعاب مشهورة عالميًا مثل شعاب جوردون وجاكسون تزخر بالأسماك القرشية والكبيرة.',
        image: '/images/hero/hero-red-sea.jpg',
      },
      {
        name: 'Sharm Old Market',
        nameAr: 'سوق شرم القديم',
        description:
          'A local market for spices, textiles, and Sinai handicrafts away from the resorts.',
        descriptionAr:
          'سوق محلي للتوابل والمنسوجات والحرف السينائية بعيدًا عن المنتجعات.',
        image: '/images/destinations/red-sea.jpg',
      },
    ],
    activities: [
      {
        title: 'Reef Diving',
        titleAr: 'الغوص في الشعاب',
        description:
          'Drift and wall dives at Ras Mohammed and Tiran’s famous reef systems.',
        descriptionAr:
          'غوص انجرافي وعلى الجدران في أنظمة شعاب رأس محمد وتيران الشهيرة.',
      },
      {
        title: 'St. Catherine & Sinai',
        titleAr: 'سانت كاترين وجبل سيناء',
        description:
          'Visit the ancient monastery and hike or drive Mount Sinai for sunrise.',
        descriptionAr:
          'زر الدير القديم وتسلق أو اسلك الطريق إلى جبل سيناء لشروق الشمس.',
      },
      {
        title: 'Desert Quad Safari',
        titleAr: 'سفاري صحراوية بأربع عجلات',
        description:
          'Explore wadis and Bedouin trails in the surrounding mountains.',
        descriptionAr:
          'استكشف الأودية ومسارات البدو في الجبال المحيطة.',
      },
      {
        title: 'Marina & Beach Days',
        titleAr: 'أيام الشاطئ والمارينا',
        description:
          'Relax on private beaches or stroll the marina’s restaurants and shops.',
        descriptionAr:
          'استرخِ على الشواطئ الخاصة أو تجول في مطاعم ومنافذ المارينا.',
      },
    ],
    bestTime:
      'April to June and September to November bring the best balance of warm weather, calm seas, and thinner crowds. Summer is hot but popular for diving.',
    bestTimeAr:
      'من أبريل إلى يونيو ومن سبتمبر إلى نوفمبر يكون أفضل توازن بين الطقس الدافئ والبحار الهادئة وأعداد أقل من الزوار. الصيف حار لكنه محبوب بين الغواصين.',
    gallery: [
      '/images/hero/hero-red-sea.jpg',
      '/images/travel-moments/red-sea-escapes.jpg',
      '/images/experiences/beaches-relaxation.jpg',
      '/images/destinations/red-sea.jpg',
      '/images/trips/hurghada-beach-escape.jpg',
    ],
    relatedTrips: ['red-sea-beach-holiday'],
  },
  {
    id: 'dahab',
    name: 'Dahab',
    nameAr: 'دهب',
    location: 'South Sinai, Egypt',
    locationAr: 'جنوب سيناء، مصر',
    category: 'Coastal',
    cardImage: '/images/trips/dahab-coastal-adventure.jpg',
    heroImage: '/images/experiences/beaches-relaxation.jpg',
    description:
      'A laid-back coastal village known for its Blue Hole, world-class shore diving, windsurfing, and relaxed Bedouin atmosphere.',
    descriptionAr:
      'قرية ساحلية هادئة مشهورة بالثقب الأزرق وغوص الشاطئ عالمي المستوى وركوب الأمواج بروح بدوية مريحة.',
    about:
      'Dahab is Egypt’s barefoot diving capital — a string of Bedouin villages along the Gulf of Aqaba where the desert meets the sea. The Blue Hole and the Canyon are legendary dive sites, while the village itself keeps a mellow, unplugged vibe of beach camps, shisha corners, and starry nights.',
    aboutAr:
      'دهب هي عاصمة الغوص الحافية في مصر — سلسلة من القرى البدوية على خليج العقبة حيث تلتقي الصحراء بالبحر. الثقب الأزرق والوادي من أشهر مواقع الغوص، بينما تحتفظ القرية بروح هادئة من مخيمات الشاطئ وأركيل الشيشة والليالي المرصعة بالنجوم.',
    attractions: [
      {
        name: 'The Blue Hole',
        nameAr: 'الثقب الأزرق',
        description:
          'A deep circular sinkhole and one of the most famous dive sites on Earth.',
        descriptionAr:
          'حفرة دائرية عميقة ومن أشهر مواقع الغوص في العالم.',
        image: '/images/trips/dahab-coastal-adventure.jpg',
      },
      {
        name: 'The Canyon',
        nameAr: 'الوادي',
        description:
          'A spectacular underwater gorge with arches, swim-throughs, and reef walls.',
        descriptionAr:
          'وادٍ تحت الماء مذهل بأقواس وممرات سباحة وجدران مرجانية.',
        image: '/images/experiences/beaches-relaxation.jpg',
      },
      {
        name: 'Dahab Promenade',
        nameAr: 'كورنيش دهب',
        description:
          'A waterfront strip of beach camps, cafés, and Bedouin craft shops.',
        descriptionAr:
          'شريط على الواجهة البحرية من مخيمات الشاطئ والكافيهات ومتاجر الحرف البدوية.',
        image: '/images/travel-moments/red-sea-escapes.jpg',
      },
      {
        name: 'Nabq & South Bay',
        nameAr: 'نبق والخليج الجنوبي',
        description:
          'Quieter beaches and mangroves south of the village for peaceful swims.',
        descriptionAr:
          'شواطئ أهدأ وأحراج قرمبية جنوب القرية لسباحات هادئة.',
        image: '/images/hero/hero-red-sea.jpg',
      },
    ],
    activities: [
      {
        title: 'Shore & Boat Diving',
        titleAr: 'الغوص من الشاطئ والبحر',
        description:
          'Walk-in dive sites like the Islands and Bell, plus boat trips to Shaab Maksor.',
        descriptionAr:
          'مواقع غوص يمكن الوصول إليها مشيًا مثل الجزر والجرس، إضافة إلى رحلات بحرية إلى شعب مكسور.',
      },
      {
        title: 'Windsurfing & Kitesurfing',
        titleAr: 'ركوب الأمواج الشراعية',
        description:
          'Consistent Gulf winds make Dahab a year-round wind sports hub.',
        descriptionAr:
          'الرياح المستمرة في الخليج تجعل دهب وجهة رئيسية لرياضات الأمواج على مدار العام.',
      },
      {
        title: 'Bedouin Dinner Experience',
        titleAr: 'تجربة عشاء بدوية',
        description:
          'Share mezze and stories with Bedouin hosts under the desert stars.',
        descriptionAr:
          'تشارك المقبلات والقصص مع مضيفين بدو تحت نجوم الصحراء.',
      },
      {
        title: 'Stargazing & Yoga',
        titleAr: 'رصد النجوم واليوغا',
        description:
          'Minimal light pollution means some of Egypt’s darkest, clearest skies.',
        descriptionAr:
          'تلوث ضوئي شبه معدوم يعني بعضًا من أظلم وأصفى سماء في مصر.',
      },
    ],
    bestTime:
      'Spring and autumn are perfect for diving and wind sports. Summer brings strong winds ideal for kitesurfing but hot days; winter is mild and uncrowded.',
    bestTimeAr:
      'الربيع والخريف مثاليان للغوص ورياضات الأمواج. الصيف يجلب رياحًا قوية مثالية للكايت سيرفنج لكن بأيام حارة، والشتاء معتدل وغير مزدحم.',
    gallery: [
      '/images/trips/dahab-coastal-adventure.jpg',
      '/images/experiences/beaches-relaxation.jpg',
      '/images/travel-moments/red-sea-escapes.jpg',
      '/images/hero/hero-red-sea.jpg',
    ],
    relatedTrips: ['dahab-nomad-diving'],
  },
  {
    id: 'siwa',
    name: 'Siwa Oasis',
    nameAr: 'واحة سيوة',
    location: 'Western Desert, Egypt',
    locationAr: 'الصحراء الغربية، مصر',
    category: 'Nature & Oases',
    cardImage: '/images/destinations/siwa.jpg',
    heroImage: '/images/hero/hero-siwa.jpg',
    description:
      'A remote oasis in the Western Desert, home to ancient Berber culture, salt lakes, palm groves, and the Temple of the Oracle of Amun.',
    descriptionAr:
      'واحة نائية في الصحراء الغربية، موطن ثقافة أمازيغية قديمة وبحيرات مالحة وبساتين نخيل ومعبد واحة أمون.',
    about:
      'Siwa is Egypt’s most isolated oasis — a green island of palm groves and salt lakes surrounded by golden dunes, where Amazigh (Berber) culture has survived for thousands of years. Visit the Temple of the Oracle where Alexander the Great was proclaimed son of Amun, swim in Cleopatra’s Pool, and sleep under some of the darkest skies in Egypt.',
    aboutAr:
      'سيوة هي أكثر واحات مصر عزلة — جزيرة خضراء من بساتين النخيل والبحيرات المالحة تحيط بها الكثبان الذهبية، حيث صمدت الثقافة الأمازيغية لآلاف السنين. زر معبد واحة أمون حيث أُعلن الإسكندر الأكبر ابنًا لآمون، وسبح في حمام كليوباترا، ونم تحت بعض من أظلم سماء في مصر.',
    attractions: [
      {
        name: 'Temple of the Oracle of Amun',
        nameAr: 'معبد واحة أمون',
        description:
          'The ancient oracle where Alexander the Great sought confirmation of his divine parentage.',
        descriptionAr:
          'الواحة القديمة التي قصدها الإسكندر الأكبر للتأكد من نسبه الإلهي.',
        image: '/images/hero/hero-siwa.jpg',
      },
      {
        name: 'Cleopatra’s Pool',
        nameAr: 'حمام كليوباترا',
        description:
          'A natural spring pool ringed by date palms, rich in minerals.',
        descriptionAr:
          'مسبح مياه طبيعية تحيط به أشجار النخيل، غني بالمعادن.',
        image: '/images/travel-moments/serenity-of-siwa.jpg',
      },
      {
        name: 'Great Sand Sea',
        nameAr: 'بحر الرمال العظيم',
        description:
          'Towering dunes on the horizon — a stark contrast to the oasis greenery.',
        descriptionAr:
          'كثبان شاهقة على الأفق — تناقض صارخ مع خضرة الواحة.',
        image: '/images/trips/siwa-oasis-retreat.jpg',
      },
      {
        name: 'Siwa Old Town',
        nameAr: 'مدينة سيوة القديمة',
        description:
          'A maze of mud-brick alleys, palm-shaded courtyards, and Amazigh craft shops.',
        descriptionAr:
          'متاهة من أزقة الطوب اللبن وأفنية مظللة بالنخيل ومتاجر الحرف الأمازيغية.',
        image: '/images/destinations/siwa.jpg',
      },
    ],
    activities: [
      {
        title: 'Desert Trekking & Camel Rides',
        titleAr: 'رحلات الصحراء وركوب الجمال',
        description:
          'Trek into the Great Sand Sea or ride camels to sunset viewpoints.',
        descriptionAr:
          'توجه في رحلة إلى بحر الرمال العظيم أو اركب الجمال إلى نقاط غروب الشمس.',
      },
      {
        title: 'Salt Lake Swimming',
        titleAr: 'السباحة في البحيرات المالحة',
        description:
          'Float effortlessly in the mineral-rich salt lakes on the oasis edge.',
        descriptionAr:
          'طفُ بلا جهد في البحيرات المالحة الغنية بالمعادن على أطراف الواحة.',
      },
      {
        title: 'Amazigh Culture Experience',
        titleAr: 'تجربة الثقافة الأمازيغية',
        description:
          'Share tea, bread, and stories with local families in the old town.',
        descriptionAr:
          'تشارك الشاي والخبز والقصص مع عائلات محلية في المدينة القديمة.',
      },
      {
        title: 'Stargazing & Silence',
        titleAr: 'رصد النجوم والسكينة',
        description:
          'The remote location offers some of Egypt’s darkest, most star-filled skies.',
        descriptionAr:
          'الموقع النائي يوفر بعضًا من أظلم سماء مرصعة بالنجوم في مصر.',
      },
    ],
    bestTime:
      'October to April is the comfortable season; summer days are extremely hot but the nights are cool. Winter nights can be chilly, so pack layers.',
    bestTimeAr:
      'من أكتوبر إلى أبريل هو الموسم المعتدل؛ أيام الصيف حارة جدًا لكن الليالي معتدلة. ليالي الشتاء قد تكون باردة، لذا احزم ملابس دافئة.',
    gallery: [
      '/images/destinations/siwa.jpg',
      '/images/hero/hero-siwa.jpg',
      '/images/trips/siwa-oasis-retreat.jpg',
      '/images/travel-moments/serenity-of-siwa.jpg',
      '/images/experiences/nature-oases.jpg',
    ],
    relatedTrips: ['siwa-oasis-desert', 'white-desert-expedition'],
  },
]

export function getDestinationById(id) {
  return destinations.find((destination) => destination.id === id)
}
