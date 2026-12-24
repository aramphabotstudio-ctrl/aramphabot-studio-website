import type { Language } from "@/data/i18n";

type ServiceQuestions = {
  title: string;
  items: { question: string; answer: string; slug?: string }[];
};

export const serviceQuestions: Record<Language, ServiceQuestions> = {
  en: {
    title: "Starting a project",
    items: [
      {
        question: "How can a beachfront restaurant offer shade without closing off the sea?",
        answer: "At Luca Beach Club in Sichon, we left the dining pavilion open to the beach. Strips of white fabric beneath the curved roof soften the light and move with the breeze. From a seat in the shade, the water stays in view.",
        slug: "luca-beach-club-sichon",
      },
      {
        question: "Can an existing building become a café?",
        answer: "At Soulciety Coffee in Rayong, we converted a storage building on a narrow lane. The contrast between a quiet white exterior and a luminous red ceiling gives the café a distinct identity. For another site, we would start with the existing structure, access and the route from counter to table.",
        slug: "soulciety-coffee-rayong",
      },
      {
        question: "How can a city home feel private and still have daylight?",
        answer: "Our Suk Sabai Home concept for Bangkok turns the living room and children’s study towards a central courtyard. The courtyard brings daylight into both rooms while solid walls screen views from the street.",
        slug: "suk-sabai-home",
      },
      {
        question: "What should I prepare for a first conversation?",
        answer: "Tell us where the site is, who will use it and what you want to change. An approximate floor area, budget range and target opening or move-in date help us discuss the scope. For a renovation, photographs or an existing plan are useful too.",
      },
    ],
  },
  th: {
    title: "ก่อนเริ่มออกแบบ",
    items: [
      {
        question: "ร้านอาหารริมทะเลจะให้ร่มเงาโดยไม่บังวิวได้อย่างไร",
        answer: "ที่ Luca Beach Club สิชล เราเปิดด้านข้างของศาลารับประทานอาหารไปทางชายหาด แถบผ้าสีขาวใต้หลังคาโค้งช่วยกรองแสงและขยับไปตามลม แม้นั่งอยู่ในร่มก็ยังมองเห็นทะเล",
        slug: "luca-beach-club-sichon",
      },
      {
        question: "อาคารเดิมปรับเป็นคาเฟ่ได้ไหม",
        answer: "ที่ Soulciety Coffee ระยอง เราปรับอาคารเก็บของในซอยแคบให้เป็นคาเฟ่ ใช้ผิวอาคารสีขาวตัดกับฝ้าไฟสีแดงด้านในให้คนจดจำร้านได้ สำหรับอาคารอื่น เราจะเริ่มจากดูโครงสร้างเดิม ทางเข้า และเส้นทางจากเคาน์เตอร์ไปถึงโต๊ะ",
        slug: "soulciety-coffee-rayong",
      },
      {
        question: "บ้านในเมืองจะรับแสงธรรมชาติโดยยังมีความเป็นส่วนตัวได้อย่างไร",
        answer: "ในแบบแนวคิด Suk Sabai Home ที่กรุงเทพฯ เราหันห้องนั่งเล่นและมุมอ่านหนังสือของเด็ก ๆ เข้าหาสวนกลางบ้าน ทั้งสองพื้นที่จึงรับแสงจากด้านในได้ ขณะที่ผนังทึบช่วยบังสายตาจากถนน",
        slug: "suk-sabai-home",
      },
      {
        question: "คุยกับสตูดิโอครั้งแรกต้องเตรียมอะไรบ้าง",
        answer: "เล่าให้เราฟังว่าโครงการอยู่ที่ไหน ใครจะใช้พื้นที่ และอยากเปลี่ยนอะไร หากทราบขนาดพื้นที่ งบประมาณคร่าว ๆ และช่วงเวลาที่อยากเปิดร้านหรือเข้าอยู่ จะช่วยให้คุยเรื่องขอบเขตงานได้ชัดขึ้น สำหรับงานปรับปรุง ภาพถ่ายหรือแปลนอาคารเดิมก็ช่วยได้มาก",
      },
    ],
  },
};
