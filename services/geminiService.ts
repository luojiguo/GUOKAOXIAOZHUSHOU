
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, AIRootResponse, Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateStudyPlan = async (profile: UserProfile): Promise<AIRootResponse> => {
  const model = ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `
      我是国考小白。我的情况如下：
      - 每天可用时间：${profile.dailyTime} 小时
      - 个人背景：${profile.background}
      - 目标考试时间：${profile.examDate}
      - 擅长领域：${profile.strengths.join(', ') || '无'}
      
      请为我制定一个详细的备考计划。首先解释为什么要先从哪个板块开始（基于我的背景），然后给出具体的阶段性建议。
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          advice: {
            type: Type.STRING,
            description: "对小白的建议和起始板块推荐理由"
          },
          stages: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                duration: { type: Type.STRING },
                focus: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                resources: { type: Type.STRING }
              },
              required: ["title", "duration", "focus", "resources"]
            }
          }
        },
        required: ["advice", "stages"]
      }
    }
  });

  const response = await model;
  return JSON.parse(response.text || "{}");
};

/**
 * 模拟从第三方或云端获取题目
 * 实际上是利用 Gemini 的能力生成符合特定板块要求的真实模拟题
 */
export const fetchQuestionsFromCloud = async (sectionName: string, count: number = 3): Promise<Question[]> => {
  const model = ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `请为中国国家公务员考试的“${sectionName}”板块生成 ${count} 道高质量模拟题。
    要求：
    1. 题目难度适中，符合国考大纲。
    2. 包含完整的题干、四个选项、正确选项索引（0-3）以及详细的深度解析。
    3. 解析要通俗易懂，适合小白学习。`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING, description: "随机唯一ID" },
            text: { type: Type.STRING, description: "题干内容" },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "四个选项"
            },
            correctAnswer: { type: Type.INTEGER, description: "正确答案的索引(0-3)" },
            explanation: { type: Type.STRING, description: "详细解析内容" }
          },
          required: ["id", "text", "options", "correctAnswer", "explanation"]
        }
      }
    }
  });

  const response = await model;
  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("解析题目失败", e);
    return [];
  }
};
