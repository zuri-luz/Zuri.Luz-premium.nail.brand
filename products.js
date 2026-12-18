// Product line, in the order a master uses it. Text from the ZURI LUZ brand presentation.
window.ZL_PRODUCTS = [
  {
    id: 'ph-bond', name: 'PH Bond', stage: 'prep', cure: 0, video: 'prep-process',
    ru: {
      tag: 'Профессиональная подготовка ногтевой пластины',
      text: 'Удаляет излишнюю влагу и натуральные масла с ногтевой пластины, балансирует уровень pH и подготавливает ноготь к праймеру, базе и моделирующим материалам. Первый и один из ключевых этапов подготовки перед любым искусственным покрытием.',
      use: ['обезжиривание ногтевой пластины', 'подготовка поверхности ногтя', 'улучшение сцепления материалов', 'повышение стойкости покрытия'],
      pros: ['быстро высыхает на воздухе', 'не требует полимеризации', 'подходит для всех профессиональных систем'],
      how: 'После опила формы, обработки кутикулы и удаления пыли нанесите тонкий слой на натуральную ногтевую пластину. Средство высыхает на воздухе за несколько секунд, после чего наносится праймер.'
    },
    en: {
      tag: 'Professional nail plate preparation',
      text: 'Removes excess moisture and natural oils from the nail plate, balances pH and prepares the nail for primer, base and sculpting materials. The first, and one of the most important, steps before any artificial coating.',
      use: ['dehydrating the nail plate', 'preparing the nail surface', 'better adhesion of materials', 'longer-lasting wear'],
      pros: ['air-dries in seconds', 'no curing needed', 'works with every professional system'],
      how: 'After shaping, cuticle work and dust removal, apply a thin layer to the natural nail. It air-dries in a few seconds; then apply primer.'
    }
  },
  {
    id: 'primer', name: 'Primer', stage: 'prep', cure: 0, img: 'white-spheres',
    ru: {
      tag: 'Надёжное сцепление материала с ногтевой пластиной',
      text: 'Усиливает сцепление между натуральным ногтем и искусственным материалом. Формирует тонкий адгезионный слой, благодаря которому база и другие материалы держатся стабильно, и значительно снижает риск отслоек.',
      use: ['усиление сцепления материала с ногтем', 'предотвращение отслоек', 'повышение стойкости покрытия'],
      pros: ['надёжная фиксация материалов', 'подходит для укрепления и моделирования', 'деликатное воздействие на натуральный ноготь'],
      how: 'Нанесите тонким слоем после PH Bond. Высыхает на воздухе и не требует полимеризации.'
    },
    en: {
      tag: 'A secure bond between product and nail',
      text: 'Strengthens the bond between the natural nail and the artificial material. It forms a thin adhesive layer that holds base and other products in place and greatly reduces the risk of lifting.',
      use: ['stronger adhesion to the nail', 'preventing lifting', 'longer-lasting wear'],
      pros: ['reliable hold for every layer', 'suited to strengthening and sculpting', 'gentle on the natural nail'],
      how: 'Apply a thin layer after PH Bond. It air-dries; no curing needed.'
    }
  },
  {
    id: 'rubber-base', name: 'Rubber Base', stage: 'base', cure: 60, video: 'clear',
    ru: {
      tag: 'Эластичная база для прочного и долговечного покрытия',
      text: 'Каучуковая база с высокой адгезией для укрепления натуральных ногтей и надёжной основы под цвет. Эластичная структура компенсирует нагрузку на ногтевую пластину и защищает от сколов и трещин, а самовыравнивающаяся текстура помогает быстро получить ровную поверхность.',
      use: ['базовое покрытие под цветной гель', 'укрепление натуральных ногтей', 'выравнивание ногтевой пластины', 'подложка под BIAB и другие системы'],
      pros: ['высокая адгезия', 'эластичность покрытия', 'защита от сколов и трещин', 'комфортная самовыравнивающаяся текстура'],
      how: 'После PH Bond и праймера нанесите тонкий слой и полимеризуйте в LED-лампе 60 секунд. Затем можно наносить цвет или укрепляющий материал.'
    },
    en: {
      tag: 'A flexible base for strong, long-wearing results',
      text: 'A high-adhesion rubber base that strengthens natural nails and gives colour a secure foundation. Its flexible structure absorbs stress on the nail plate to prevent chips and cracks, and the self-levelling texture makes a smooth surface quick to achieve.',
      use: ['base coat under colour gel', 'strengthening natural nails', 'levelling the nail plate', 'underlayer for BIAB and other systems'],
      pros: ['high adhesion', 'flexible wear', 'protects against chips and cracks', 'comfortable self-levelling texture'],
      how: 'After PH Bond and primer, apply a thin layer and cure in an LED lamp for 60 seconds. Then apply colour or a strengthening product.'
    }
  },
  {
    id: 'biab', name: 'BIAB', stage: 'build', cure: 60, video: 'biab-3in1', palette: 'biab', vol: '20 ml', gallery: ['biab-a', 'biab-b'],
    ru: {
      tag: 'Builder in a Bottle — универсальный продукт 3-в-1',
      text: 'Коллекция жёстких гелей во флаконе с кистью (20 ml): подходит как для укрепления, так и для наращивания до 1 см. Объединяет свойства базы, укрепляющего геля и моделирующего материала. Укрепляет натуральные ногти, выравнивает архитектуру и помогает создать аккуратную форму. Мастера ценят BIAB за удобство, стабильный результат и сокращение времени процедуры.',
      use: ['укрепление натуральных ногтей', 'наращивание до 1 см', 'выравнивание ногтевой пластины', 'создание архитектуры ногтя'],
      pros: ['продукт 3-в-1', 'самовыравнивающаяся текстура', 'удобство и скорость работы', 'натуральные камуфлирующие оттенки'],
      how: 'После PH Bond и праймера нанесите первый тонкий слой и полимеризуйте 60 секунд. Вторым слоем выровняйте и укрепите ноготь, выстройте архитектуру и снова полимеризуйте 60 секунд. Оставьте как самостоятельное покрытие под глянцевым или матовым топом либо используйте как основу под цвет.'
    },
    en: {
      tag: 'Builder in a Bottle: one product, three jobs',
      text: 'A collection of builder gels in a bottle with a brush (20 ml), for both strengthening and extensions up to 1 cm. Combines a base, a strengthening gel and a sculpting material. It reinforces natural nails, levels the architecture and shapes a neat nail. Masters choose BIAB for its ease, consistent results and shorter appointments.',
      use: ['strengthening natural nails', 'extensions up to 1 cm', 'levelling the nail plate', 'building nail architecture'],
      pros: ['3-in-1 product', 'self-levelling texture', 'quick and easy to work with', 'natural camouflage shades'],
      how: 'After PH Bond and primer, apply a thin first layer and cure for 60 seconds. Use a second layer to level, strengthen and build the apex, then cure for 60 seconds. Finish with a gloss or matte top on its own, or use it as a base for colour.'
    }
  },
  {
    id: 'acrygel', name: 'AcryGel', stage: 'build', cure: 60, img: 'acrygel-tube', palette: 'acrygel', vol: '60 g', gallery: ['acry-002', 'acry-003', 'acry-004', 'acrygel'], video2: 'acrygel-how',
    ru: {
      tag: 'Материал для прочного моделирования',
      text: 'Универсальный материал, с помощью которого можно легко укрепить, дорастить или нарастить любые ногти (туба 60 g). Сочетает прочность акрила и гибкость геля и даёт мастеру полный контроль над моделированием. Стабильная консистенция не растекается, поэтому архитектуру ногтя можно формировать спокойно.',
      use: ['наращивание ногтей', 'коррекция формы', 'укрепление ногтей'],
      pros: ['стабильная текстура', 'не растекается', 'удобство моделирования', 'прочность после полимеризации'],
      how: 'Выполните стандартную схему: PH Bond, праймер и тонкий слой Rubber Base. Выложите материал на ноготь, смоделируйте кистью и полимеризуйте в LED-лампе 60 секунд.'
    },
    en: {
      tag: 'For strong, controlled sculpting',
      text: 'A versatile material to strengthen, extend or rebuild any nails with ease (60 g tube). It combines the strength of acrylic with the flexibility of gel, giving the master full control while sculpting. The stable consistency does not run, so the nail architecture can be shaped calmly.',
      use: ['nail extensions', 'shape correction', 'strengthening'],
      pros: ['stable texture', 'does not run', 'easy to sculpt', 'strong once cured'],
      how: 'Follow the standard prep: PH Bond, primer and a thin layer of Rubber Base. Place the product on the nail, shape it with a brush and cure in an LED lamp for 60 seconds.'
    }
  },
  {
    id: 'solidity', name: 'Solidity Gel', stage: 'colour', cure: 60, palette: 'solidity', hemaFree: true, video: 'solid-gel-flowers',
    ru: {
      tag: 'Профессиональный гель для цвета и дизайна',
      text: 'Высокопигментированный цветной гель с плотной кремовой текстурой для точной работы. Не растекается, позволяет выполнять и тонкие линии, и плотные заливки. Белый оттенок особенно хорош для классического френча с чистой чёткой линией.',
      use: ['цветное покрытие', 'французский маникюр', 'создание дизайнов', 'прорисовка декоративных элементов'],
      pros: ['высокая концентрация пигмента', 'кремовая текстура без растекания', 'точный контроль материала', 'формула без HEMA и TPO'],
      how: 'Наносите на подготовленный ноготь после базы, BIAB или другого укрепляющего материала тонким слоем либо используйте для дизайна. Полимеризация 60 секунд.'
    },
    en: {
      tag: 'Professional gel for colour and nail art',
      text: 'A highly pigmented colour gel with a dense, creamy texture for precise work. It holds its shape, so it handles both fine lines and solid colour. The white shade is ideal for a classic French with a clean, crisp smile line.',
      use: ['colour coating', 'French manicure', 'nail art', 'fine decorative detail'],
      pros: ['high pigment load', 'creamy texture that does not run', 'precise control', 'HEMA- and TPO-free formula'],
      how: 'Apply to a prepared nail over base, BIAB or another strengthening product, in a thin layer or for detail work. Cure for 60 seconds.'
    }
  },
  {
    id: 'gel-polish', name: 'Gel Polish', stage: 'colour', cure: 60, video: 'reds', palette: 'gel', vol: '20 ml', gallery: ['gel-fan', 'gel-007', 'gel-038', 'gel-042'],
    ru: {
      tag: 'Насыщенный цвет и стойкость покрытия',
      text: 'Цветные гели ZURI LUZ отличаются высокой пигментацией и равномерным нанесением. Многие оттенки дают плотный цвет с первого слоя: это ускоряет работу и делает расход материала экономичнее.',
      use: ['цветное покрытие на базу или укрепляющий материал'],
      pros: ['насыщенная пигментация', 'равномерное нанесение', 'стойкость до 4 недель', 'широкая палитра оттенков'],
      how: 'Нанесите тонким слоем на базу или укрепляющий материал и полимеризуйте 60 секунд. Затем перекройте топом.'
    },
    en: {
      tag: 'Rich colour that lasts',
      text: 'ZURI LUZ colour gels are highly pigmented and apply evenly. Many shades give full coverage in one coat, which speeds up the appointment and makes every bottle go further.',
      use: ['colour over base or a strengthening product'],
      pros: ['rich pigmentation', 'even application', 'up to 4 weeks of wear', 'a wide range of shades'],
      how: 'Apply a thin layer over base or a strengthening product and cure for 60 seconds. Seal with a top coat.'
    }
  },
  {
    id: 'hema-free', name: 'HEMA-Free Gel Polish', stage: 'colour', cure: 60, video: 'berries', palette: 'hema', hemaFree: true,
    ru: {
      tag: 'Гипоаллергенное цветное покрытие',
      text: 'Линия для клиентов с чувствительной кожей и склонностью к аллергическим реакциям. Формула не содержит HEMA и TPO и при этом сохраняет насыщенность цвета и стойкость.',
      use: ['цветное покрытие для чувствительных клиентов'],
      pros: ['формула без HEMA и TPO', 'высокая пигментация', 'комфортное покрытие'],
      how: 'Нанесите на базу или укрепляющий материал и полимеризуйте 60 секунд. Затем перекройте топом.'
    },
    en: {
      tag: 'Hypoallergenic colour',
      text: 'Made for clients with sensitive skin or a tendency to allergic reactions. The formula contains no HEMA or TPO yet keeps full colour intensity and wear.',
      use: ['colour for sensitive clients'],
      pros: ['HEMA- and TPO-free formula', 'high pigmentation', 'comfortable to wear'],
      how: 'Apply over base or a strengthening product and cure for 60 seconds. Seal with a top coat.'
    }
  },
  {
    id: 'matte-top', name: 'Matte No Wipe Top Coat', stage: 'finish', cure: 60, img: 'sand-portrait',
    ru: {
      tag: 'Бархатистый матовый финиш',
      text: 'Создаёт глубокий матовый эффект и не требует снятия липкого слоя.',
      use: ['матовое финишное покрытие'],
      pros: ['ультраматовый эффект', 'равномерное покрытие', 'без липкого слоя'],
      how: 'Нанесите на цветное покрытие и полимеризуйте 60 секунд.'
    },
    en: {
      tag: 'A velvety matte finish',
      text: 'Gives a deep matte effect with no sticky layer to wipe off.',
      use: ['matte finishing coat'],
      pros: ['ultra-matte effect', 'even coverage', 'no sticky layer'],
      how: 'Apply over colour and cure for 60 seconds.'
    }
  },
  {
    id: 'shiny-top', name: 'Shiny No Wipe Top Coat', stage: 'finish', cure: 60, video: 'shiny-top',
    ru: {
      tag: 'Зеркальный блеск и защита маникюра',
      text: 'Придаёт покрытию яркий зеркальный блеск и защищает маникюр от сколов, царапин и пожелтения.',
      use: ['глянцевое финишное покрытие'],
      pros: ['глубокий глянцевый блеск', 'защита покрытия', 'стойкость до 4 недель', 'без липкого слоя'],
      how: 'Нанесите на цветное покрытие и полимеризуйте 60 секунд.'
    },
    en: {
      tag: 'Mirror shine that protects',
      text: 'Adds a bright mirror shine and protects the manicure from chips, scratches and yellowing.',
      use: ['high-gloss finishing coat'],
      pros: ['deep gloss', 'protects the coating', 'up to 4 weeks of wear', 'no sticky layer'],
      how: 'Apply over colour and cure for 60 seconds.'
    }
  }
];

// Which steps each service uses, from the "how to apply" instructions.
window.ZL_ROUTINES = {
  gel:       ['ph-bond', 'primer', 'rubber-base', 'gel-polish', 'shiny-top'],
  sensitive: ['ph-bond', 'primer', 'rubber-base', 'hema-free', 'matte-top'],
  biab:      ['ph-bond', 'primer', 'biab', 'shiny-top'],
  extension: ['ph-bond', 'primer', 'rubber-base', 'acrygel', 'gel-polish', 'shiny-top'],
  french:    ['ph-bond', 'primer', 'biab', 'solidity', 'shiny-top']
};
