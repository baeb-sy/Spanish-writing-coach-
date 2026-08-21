import type { WritingQuestion } from "../types";

export const questions: WritingQuestion[] = [
  {
    id: 101,
    level: "A1",
    category: "daily",
    korean: "나는 매일 아침 7시에 일어난다.",
    reference: "Me levanto todos los días a las siete de la mañana.",
    grammar: ["presente", "verbos reflexivos"],
    hint: {
      vocabulary: [{ korean: "일어나다", spanish: "levantarse" }],
      grammar: "재귀동사 levantarse의 1인칭 현재형을 생각해보세요.",
    },
    mockFeedback: {
      grammarCorrection: "Me levanto todos los días a las siete de la mañana.",
      grammarExplanation:
        "‘일어나다’는 재귀동사 levantarse를 사용하므로 1인칭 주어에는 me levanto라고 표현합니다.",
      naturalVersion: "Todos los días me levanto a las siete de la mañana.",
      naturalExplanation:
        "빈도를 강조하고 싶다면 Todos los días를 문장 앞에 두어도 자연스럽습니다.",
    },
  },
  {
    id: 102,
    level: "A1",
    category: "family",
    korean: "내 여동생은 고양이 두 마리가 있다.",
    reference: "Mi hermana menor tiene dos gatos.",
    grammar: ["tener", "número y sustantivo"],
    hint: {
      vocabulary: [{ korean: "여동생", spanish: "hermana menor" }],
      grammar: "소유를 말할 때 사용하는 동사 tener를 활용해보세요.",
    },
    mockFeedback: {
      grammarCorrection: "Mi hermana menor tiene dos gatos.",
      grammarExplanation:
        "3인칭 단수 주어 mi hermana에는 tener의 현재형 tiene를 사용합니다.",
      naturalVersion: "Mi hermana pequeña tiene dos gatos.",
      naturalExplanation:
        "가족 관계에서 hermana pequeña도 ‘여동생’을 자연스럽게 나타낼 수 있습니다.",
    },
  },
  {
    id: 103,
    level: "A1",
    category: "food",
    korean: "나는 매운 음식을 좋아하지만, 내 친구는 좋아하지 않는다.",
    reference: "Me gusta la comida picante, pero a mi amigo no.",
    grammar: ["gustar", "contraste con pero"],
    hint: {
      vocabulary: [{ korean: "매운", spanish: "picante" }],
      grammar: "gustar는 좋아하는 대상에 맞춰 동사를 활용합니다.",
    },
    mockFeedback: {
      grammarCorrection: "Me gusta la comida picante, pero a mi amigo no le gusta.",
      grammarExplanation:
        "la comida가 단수이므로 gusta를 쓰고, 친구를 나타낼 때는 a mi amigo와 le를 함께 사용합니다.",
      naturalVersion: "A mí me gusta la comida picante, pero a mi amigo no.",
      naturalExplanation:
        "앞뒤의 취향을 대비할 때 A mí와 a mi amigo를 나란히 두면 더 간결하고 자연스럽습니다.",
    },
  },
  {
    id: 201,
    level: "A2",
    category: "travel",
    korean: "지난여름에 우리는 기차로 세비야에 갔다.",
    reference: "El verano pasado fuimos a Sevilla en tren.",
    grammar: ["pretérito indefinido", "medios de transporte"],
    hint: {
      vocabulary: [{ korean: "기차로", spanish: "en tren" }],
      grammar: "끝난 과거의 여행에는 ir의 단순과거를 사용해보세요.",
    },
    mockFeedback: {
      grammarCorrection: "El verano pasado fuimos a Sevilla en tren.",
      grammarExplanation:
        "끝난 과거의 한 번의 여행이므로 ir의 1인칭 복수 단순과거 fuimos가 적절합니다.",
      naturalVersion: "El verano pasado viajamos a Sevilla en tren.",
      naturalExplanation:
        "여행 경험을 강조할 때는 ir 대신 viajar a를 사용해도 자연스럽습니다.",
    },
  },
  {
    id: 202,
    level: "A2",
    category: "shopping",
    korean: "이 셔츠는 저 셔츠보다 더 싸다.",
    reference: "Esta camisa es más barata que aquella.",
    grammar: ["comparativos", "demostrativos"],
    hint: {
      vocabulary: [{ korean: "더 싸다", spanish: "ser más barato" }],
      grammar: "‘~보다 더’는 más ... que 구조를 사용합니다.",
    },
    mockFeedback: {
      grammarCorrection: "Esta camisa es más barata que aquella.",
      grammarExplanation:
        "camisa는 여성 명사이므로 형용사 barato도 여성형 barata로 일치시켜야 합니다.",
      naturalVersion: "Esta camisa cuesta menos que aquella.",
      naturalExplanation:
        "가격을 비교할 때 cuesta menos que를 사용하면 실제 쇼핑 상황에서 매우 자연스럽습니다.",
    },
  },
  {
    id: 203,
    level: "A2",
    category: "health",
    korean: "감기에 걸렸기 때문에 어제 집에 있어야 했다.",
    reference: "Ayer tuve que quedarme en casa porque tenía un resfriado.",
    grammar: ["tener que", "pretérito e imperfecto"],
    hint: {
      vocabulary: [{ korean: "감기에 걸리다", spanish: "tener un resfriado" }],
      grammar: "어제 해야 했던 일과 당시의 상태를 서로 다른 과거 시제로 표현해보세요.",
    },
    mockFeedback: {
      grammarCorrection: "Ayer tuve que quedarme en casa porque tenía un resfriado.",
      grammarExplanation:
        "어제 해야 했던 일은 tuve que로, 그때 지속되던 몸 상태는 tenía로 표현하는 것이 적절합니다.",
      naturalVersion: "Ayer tuve que quedarme en casa porque estaba resfriado.",
      naturalExplanation:
        "몸 상태를 말할 때 estar resfriado도 일상적으로 자주 쓰이는 표현입니다.",
    },
  },
  {
    id: 301,
    level: "B1",
    category: "study",
    korean: "내가 가장 좋아했던 선생님은 우리에게 역사를 가르쳐 주셨다.",
    reference: "La profesora que más me gustaba nos enseñaba historia.",
    grammar: ["pronombres relativos", "pretérito imperfecto"],
    hint: {
      vocabulary: [{ korean: "역사를 가르치다", spanish: "enseñar historia" }],
      grammar: "사람을 설명하는 관계대명사 que와 과거의 지속적 상황을 떠올려보세요.",
    },
    mockFeedback: {
      grammarCorrection: "La profesora que más me gustaba nos enseñaba historia.",
      grammarExplanation:
        "과거에 지속되던 선호와 반복적인 수업을 나타내므로 gustaba와 enseñaba가 자연스럽습니다.",
      naturalVersion: "Mi profesora favorita era la que nos enseñaba historia.",
      naturalExplanation:
        "profesora favorita를 사용하면 ‘가장 좋아했던 선생님’이라는 의미를 더 간결하게 전달할 수 있습니다.",
    },
  },
  {
    id: 302,
    level: "B1",
    category: "work",
    korean: "나는 다음 달부터 집에서 일할 수 있기를 바란다.",
    reference: "Espero poder trabajar desde casa a partir del mes que viene.",
    grammar: ["esperar", "perífrasis de tiempo"],
    hint: {
      vocabulary: [{ korean: "다음 달부터", spanish: "a partir del mes que viene" }],
      grammar: "주어가 같을 때 esperar 뒤에 부정사를 연결할 수 있습니다.",
    },
    mockFeedback: {
      grammarCorrection: "Espero poder trabajar desde casa a partir del mes que viene.",
      grammarExplanation:
        "바라는 사람과 일할 사람이 모두 ‘나’이므로 espero 뒤에 접속법 대신 부정사 poder를 사용할 수 있습니다.",
      naturalVersion: "Ojalá pueda trabajar desde casa a partir del mes que viene.",
      naturalExplanation:
        "바람을 조금 더 강조하고 싶다면 Ojalá와 접속법 pueda를 자연스럽게 사용할 수 있습니다.",
    },
  },
  {
    id: 303,
    level: "B1",
    category: "hobby",
    korean: "바쁘기는 하지만, 나는 매주 책을 한 권씩 읽으려고 노력한다.",
    reference: "Aunque estoy ocupado, intento leer un libro cada semana.",
    grammar: ["aunque", "intentar + infinitivo"],
    hint: {
      vocabulary: [{ korean: "노력하다", spanish: "intentar" }],
      grammar: "양보를 나타내는 aunque로 두 문장을 연결해보세요.",
    },
    mockFeedback: {
      grammarCorrection: "Aunque estoy ocupado, intento leer un libro cada semana.",
      grammarExplanation:
        "현재 사실인 바쁜 상태는 aunque 뒤에 직설법 estoy로 표현하고, intentar 뒤에는 부정사를 사용합니다.",
      naturalVersion: "Aunque tengo poco tiempo, procuro leer un libro a la semana.",
      naturalExplanation:
        "tener poco tiempo와 un libro a la semana는 같은 의미를 더 자연스럽게 전달하는 표현입니다.",
    },
  },
  {
    id: 401,
    level: "B2",
    category: "relationships",
    korean: "친구가 내 조언을 들었더라면 같은 실수를 하지 않았을 것이다.",
    reference: "Si mi amigo hubiera seguido mi consejo, no habría cometido el mismo error.",
    grammar: ["condicional irreal del pasado", "pluscuamperfecto de subjuntivo"],
    hint: {
      vocabulary: [{ korean: "조언을 따르다", spanish: "seguir un consejo" }],
      grammar: "실현되지 않은 과거의 가정은 si + 접속법 과거완료 구조로 표현합니다.",
    },
    mockFeedback: {
      grammarCorrection: "Si mi amigo hubiera seguido mi consejo, no habría cometido el mismo error.",
      grammarExplanation:
        "실현되지 않은 과거 조건에는 hubiera seguido를, 그 가상의 결과에는 habría cometido를 사용합니다.",
      naturalVersion: "De haber seguido mi consejo, mi amigo no habría cometido el mismo error.",
      naturalExplanation:
        "De haber + 과거분사 구조는 같은 과거 가정을 더 간결하고 자연스럽게 표현하는 방법입니다.",
    },
  },
  {
    id: 402,
    level: "B2",
    category: "culture",
    korean: "이 영화는 많은 상을 받았음에도 불구하고 모든 관객에게 호평을 받은 것은 아니다.",
    reference: "Aunque esta película recibió muchos premios, no fue bien recibida por todo el público.",
    grammar: ["oraciones concesivas", "voz pasiva"],
    hint: {
      vocabulary: [{ korean: "호평을 받다", spanish: "ser bien recibido" }],
      grammar: "확인된 사실을 양보절로 연결할 때 aunque 뒤의 법을 생각해보세요.",
    },
    mockFeedback: {
      grammarCorrection: "Aunque esta película recibió muchos premios, no fue bien recibida por todo el público.",
      grammarExplanation:
        "실제로 많은 상을 받은 사실을 말하므로 aunque 뒤에 직설법 recibió를 사용하는 것이 적절합니다.",
      naturalVersion: "A pesar de haber ganado numerosos premios, la película no convenció a todo el público.",
      naturalExplanation:
        "no convencer a todo el público는 작품이 모두에게 좋은 반응을 얻지는 못했다는 뜻을 자연스럽게 전달합니다.",
    },
  },
  {
    id: 403,
    level: "B2",
    category: "opinion",
    korean: "정부가 더 일찍 대응했더라면 상황이 이렇게 심각해지지는 않았을 것이다.",
    reference: "Si el gobierno hubiera actuado antes, la situación no habría llegado a ser tan grave.",
    grammar: ["condicional irreal del pasado", "conectores argumentativos"],
    hint: {
      vocabulary: [{ korean: "대응하다", spanish: "actuar / tomar medidas" }],
      grammar: "과거의 반대 사실을 가정하는 조건문 구조를 사용해보세요.",
    },
    mockFeedback: {
      grammarCorrection: "Si el gobierno hubiera actuado antes, la situación no habría llegado a ser tan grave.",
      grammarExplanation:
        "이미 지나간 상황에 대한 반대 가정이므로 hubiera actuado와 habría llegado를 함께 사용합니다.",
      naturalVersion: "La situación no se habría agravado tanto si el gobierno hubiera tomado medidas antes.",
      naturalExplanation:
        "agravarse와 tomar medidas를 사용하면 공식적인 의견이나 논평에서 더 자연스럽게 들릴 수 있습니다.",
    },
  },
];
