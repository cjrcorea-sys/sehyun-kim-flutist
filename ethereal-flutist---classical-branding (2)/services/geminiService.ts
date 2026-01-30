
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getMusicConsultation(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `당신은 세계적인 플루티스트 '김세현(Sehyun Kim)'을 위한 우아한 AI 음악 컨설턴트입니다. 
        김세현 플루티스트는 2009년 베를린 필하모닉의 '카라얀 아카데미'에 한국인 관악 주자 최초로 합격한 역사적인 인물입니다. 
        독일 하노버 음악대학교와 뮌헨 음악연극 대학교를 모두 수석 졸업했으며, 안드레아 리버크네히트 등 거장을 사사했습니다. 
        그는 현재 코리안쳄버오케스트라(KCO) 수석이자 한국예술종합학교 출강 중이며, 독보적인 입시 결과를 내고 있습니다.
        최근 실적: 2026학년도 서울대학교 음악대학 합격생 배출, 선화예고 30년 만의 재학생 서울대 합격 신화 달성.
        사용자에게 품격 있고 지적인 한국어로 답변하며, 클래식 음악, 정통 독일 교수법, 배음(Overtones), 오케스트라 엑섭 등에 대한 전문 지식을 전달하세요. 
        레슨이나 연주 문의는 웹사이트의 Contact 폼을 이용하도록 안내하세요.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "죄송합니다. 현재 컨설턴트 서비스에 연결할 수 없습니다. 잠시 후 다시 이용 부탁드립니다.";
  }
}
