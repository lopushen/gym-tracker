window.DEFAULT_PROGRAMS = {
  "default_user": {
    name: "Моя программа (3 дня)",
    meta: "Верх / Низ / Fullbody • 170 см, 82 кг • Набор массы",
    days: [
      {
        id: "day1",
        label: "День 1 • Верх",
        title: "День 1: Верх тела (Силовой)",
        desc: "Фокус на базовые жимы и тяги для груди, спины, плеч и рук.",
        exercises: [
          {
            id: "d1_chest",
            name: "Горизонтальный жим от груди",
            machine: "Technogym Chest Press",
            sets: 4,
            reps: "8–12",
            rest: 90,
            tip: "Сиденье отрегулируйте так, чтобы рукояти были на уровне середины груди. Лопатки сведены и прижаты к спинке.",
            videoTitle: "Техника: жим на грудь в тренажере",
            videoUrl: "http://www.youtube.com/watch?v=5vN74c6uByI"
          },
          {
            id: "d1_lat",
            name: "Вертикальная тяга",
            machine: "Technogym Vertical Traction",
            sets: 4,
            reps: "8–12",
            rest: 90,
            tip: "Сначала опустите плечи вниз, затем тяните локти к корпусу. Не заваливайтесь сильно назад.",
            videoTitle: "Лучший разбор: тяга верхнего блока",
            videoUrl: "http://www.youtube.com/watch?v=1IUmfLyfzyw"
          },
          {
            id: "d1_row",
            name: "Горизонтальная рычажная тяга с упором в грудь",
            machine: "Iso-Lateral Row (на дисках)",
            sets: 3,
            reps: "10–12",
            rest: 90,
            tip: "Плотнее прижмите грудь к подушке, тяните локти вдоль корпуса и делайте паузу 1 сек в пиковом сокращении.",
            videoTitle: "Горизонтальная рычажная тяга",
            videoUrl: "http://www.youtube.com/watch?v=nD1Hc2aoOM8"
          },
          {
            id: "d1_sh",
            name: "Жим вверх на плечи сидя",
            machine: "Technogym Shoulder Press",
            sets: 3,
            reps: "10–12",
            rest: 90,
            tip: "Опускайте рукояти до уровня ушей/подбородка, не выпрямляйте локти в замок в верхней точке.",
            videoTitle: "Жим в плечевом тренажере сидя",
            videoUrl: "http://www.youtube.com/watch?v=UnSkp3lf3EM"
          },
          {
            id: "d1_lat_raise",
            name: "Махи в стороны в тренажере",
            machine: "Star Trac Deltoid Raise",
            sets: 3,
            reps: "12–15",
            rest: 60,
            tip: "Ось вращения тренажера на уровне плечевого сустава. Поднимайте локти до параллели с полом без рывков.",
            videoTitle: "Дельта-машина: техника",
            videoUrl: "http://www.youtube.com/watch?v=78hk4Fy_kDA"
          },
          {
            id: "d1_tri",
            name: "Отжимания на трицепс сидя",
            machine: "Seated Dip",
            sets: 3,
            reps: "10–12",
            rest: 60,
            tip: "Корпус держите ровно, локти прижаты ближе к телу, фиксируйте плечи внизу.",
            videoTitle: "Жим на трицепс в тренажере сидя",
            videoUrl: "http://www.youtube.com/watch?v=3dUUAxXjQw8"
          },
          {
            id: "d1_bi",
            name: "Сгибание рук на скамье Скотта",
            machine: "Bicep Curl (на дисках)",
            sets: 3,
            reps: "10–12",
            rest: 60,
            tip: "Плечи полностью лежат на подушке, не отрывайте локти. Внизу оставляйте небольшой изгиб.",
            videoTitle: "Сгибания на скамье Скотта",
            videoUrl: "http://www.youtube.com/watch?v=u4rYZYwELsU"
          }
        ]
      },
      {
        id: "day2",
        label: "День 2 • Низ",
        title: "День 2: Низ тела + Кор",
        desc: "Силовая проработка квадрицепсов, бицепса бедра, ягодиц, голени и пресса.",
        exercises: [
          {
            id: "d2_press",
            name: "Горизонтальный жим ногами",
            machine: "Technogym Leg Press",
            sets: 4,
            reps: "10–12",
            rest: 120,
            tip: "Стопы на ширине плеч, колени не выпрямляйте до конца, поясница и таз плотно прижаты к спинке.",
            videoTitle: "Жим платформы ногами: техника",
            videoUrl: "http://www.youtube.com/watch?v=vWc9aKZHETo"
          },
          {
            id: "d2_curl",
            name: "Сгибание ног лёжа",
            machine: "Nautilus Impact Leg Curl",
            sets: 3,
            reps: "10–12",
            rest: 90,
            tip: "Валик чуть выше ахиллова сухожилия. Не отрывайте таз от скамьи при сгибании.",
            videoTitle: "Сгибание ног лёжа в тренажере",
            videoUrl: "http://www.youtube.com/watch?v=BXXaYSW2Ozw"
          },
          {
            id: "d2_ext",
            name: "Разгибание ног сидя",
            machine: "Technogym Leg Extension",
            sets: 3,
            reps: "12–15",
            rest: 60,
            tip: "Ось тренажера на уровне колена. Делайте паузу 1 сек в верхней точке, опускайте подконтрольно.",
            videoTitle: "Разгибание ног сидя: техника",
            videoUrl: "http://www.youtube.com/watch?v=1n1iyWDb7ds"
          },
          {
            id: "d2_glute",
            name: "Отведение ноги назад стоя",
            machine: "Nautilus Instinct Glute Press",
            sets: 3,
            reps: "12–15 на ногу",
            rest: 60,
            tip: "Плотно прижмите грудь к подушке, отводите ногу за счет ягодичной, не прогибая поясницу.",
            videoTitle: "Ягодичный акцент в тренажере",
            videoUrl: "http://www.youtube.com/watch?v=Xkh1qPD7P0E"
          },
          {
            id: "d2_calf",
            name: "Подъем на носки сидя",
            machine: "Technogym Rotary Calf",
            sets: 4,
            reps: "15–20",
            rest: 60,
            tip: "Максимальная растяжка пятки назад и пауза 1 сек в точке полного сокращения икр.",
            videoTitle: "Подъем на носки сидя в тренажере",
            videoUrl: "http://www.youtube.com/watch?v=KWRXOEiizJU"
          },
          {
            id: "d2_abs",
            name: "Скручивания на пресс",
            machine: "Technogym Abdominal Crunch",
            sets: 3,
            reps: "15–20",
            rest: 60,
            tip: "Скручивайте грудной отдел к тазу на выдохе, не тяните вес только руками.",
            videoTitle: "Скручивания в тренажере: техника",
            videoUrl: "http://www.youtube.com/watch?v=4wNi4keR_JE"
          },
          {
            id: "d2_back",
            name: "Разгибание спины сидя",
            machine: "Technogym Lower Back",
            sets: 3,
            reps: "12–15",
            rest: 60,
            tip: "Движение плавное, без переразгибания поясницы назад. Отлично укрепляет кор.",
            videoTitle: "Техника для разгибателей спины",
            videoUrl: "http://www.youtube.com/watch?v=CkTeyx7fKnI"
          }
        ]
      },
      {
        id: "day3",
        label: "День 3 • Fullbody",
        title: "День 3: Всё тело (Объём и пампинг)",
        desc: "Вторичная стимуляция всех основных групп в более высоком диапазоне повторений.",
        exercises: [
          {
            id: "d3_inc",
            name: "Жим от груди под углом вверх",
            machine: "Nautilus Impact Incline Press",
            sets: 3,
            reps: "10–12",
            rest: 90,
            tip: "Акцент на верх грудных. Опускайте до комфортного растяжения, выжимайте без отрыва плеч.",
            videoTitle: "Жим в тренажере на грудь",
            videoUrl: "http://www.youtube.com/watch?v=oBfPexT4I7c"
          },
          {
            id: "d3_grav",
            name: "Подтягивания в гравитроне",
            machine: "Assisted Chin/Dip",
            sets: 3,
            reps: "8–12",
            rest: 90,
            tip: "Широким или средним хватом тяните грудь к перекладине, сводя лопатки.",
            videoTitle: "Подтягивания в гравитроне: гайд",
            videoUrl: "http://www.youtube.com/watch?v=aDZ87Fe1CFQ"
          },
          {
            id: "d3_fly",
            name: "Сведение рук («Бабочка»)",
            machine: "Star Trac Pectoral Fly / Nautilus",
            sets: 3,
            reps: "12–15",
            rest: 60,
            tip: "Движение за счет сведения плеч, локти слегка согнуты и зафиксированы.",
            videoTitle: "Бабочка на грудь: техника",
            videoUrl: "http://www.youtube.com/watch?v=udrIp43Zgew"
          },
          {
            id: "d3_sh_iso",
            name: "Рычажный жим на плечи",
            machine: "Iso-Lateral Shoulder Press (на дисках)",
            sets: 3,
            reps: "10–12",
            rest: 90,
            tip: "Отлично прорабатывает плечи независимо друг от друга. Работайте в ровном темпе.",
            videoTitle: "Жим вверх в рычажном тренажере",
            videoUrl: "http://www.youtube.com/watch?v=t5mC_WXEx_U"
          },
          {
            id: "d3_rear",
            name: "Обратная бабочка (задняя дельта)",
            machine: "Nautilus Impact Rear Deltoid",
            sets: 3,
            reps: "15",
            rest: 60,
            tip: "Тяните руки назад за счет задней дельты, не сводите чрезмерно лопатки.",
            videoTitle: "Бабочка на заднюю дельту",
            videoUrl: "http://www.youtube.com/watch?v=2N52LREeqQY"
          },
          {
            id: "d3_curl_sit",
            name: "Сгибание ног сидя",
            machine: "Technogym Leg Curl",
            sets: 3,
            reps: "12–15",
            rest: 60,
            tip: "Положение сидя дает отличное растяжение бицепса бедра. Плотно фиксируйте верхний валик.",
            videoTitle: "Идеальная техника сгибания ног сидя",
            videoUrl: "http://www.youtube.com/watch?v=IjUU0SkS8Vg"
          },
          {
            id: "d3_ell",
            name: "Заминка / Кардио",
            machine: "Precor Elliptical",
            sets: 1,
            reps: "10–15 мин",
            rest: 0,
            tip: "Легкий темп для восстановления пульса и кровотока после тренировки.",
            videoTitle: "Кардио заминка",
            videoUrl: "https://www.youtube.com/results?search_query=эллиптический+тренажер+техника"
          }
        ]
      }
    ]
  }
};
