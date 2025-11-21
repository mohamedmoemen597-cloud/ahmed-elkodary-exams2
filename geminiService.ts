import { GoogleGenAI, Type } from "@google/genai";
import { ExamConfig, Question } from '../types';

// Safely access the API key in a way that works in different environments.
const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : undefined;

// Ensure the API key is set in the environment variables.
if (!apiKey) {
  throw new Error("API_KEY environment variable not set. Please ensure it is configured correctly.");
}

const ai = new GoogleGenAI({ apiKey: apiKey });

export const generateExam = async (config: ExamConfig): Promise<Question[]> => {
  const prompt = `
    أنت خبير متخصص في وضع امتحانات العلوم للمرحلة الإعدادية في مصر، ومُلم تمامًا بمنهج الصف الأول الإعدادي للعام الدراسي 2025/2026. مهمتك هي إنشاء مجموعة فريدة ومتنوعة من أسئلة الاختيار من متعدد عالية الجودة.

    **المواصفات المطلوبة:**
    1.  **موضوع الامتحان:** ${config.title}
    2.  **إجمالي عدد الأسئلة:** ${config.questionCount}
    3.  **توزيع مستويات الصعوبة (مهم جدًا):**
        *   **أسئلة صعبة (${config.hardQuestions} سؤالًا):** يجب أن تكون هذه الأسئلة عميقة وتتطلب:
            *   تطبيق المفاهيم على مواقف جديدة وغير مألوفة.
            *   الربط بين أكثر من مفهوم علمي في سؤال واحد.
            *   تحليل البيانات أو الرسوم البيانية البسيطة (إن أمكن).
            *   خيارات إجابة متشابهة ومضللة بذكاء لاختبار الفهم الدقيق.
            *   مثال على سؤال صعب: "عند وضع جسمين لهما نفس الحجم ومصنوعين من مادتين مختلفتين في سائلين مختلفين، لوحظ أن الجسم الأول يطفو في السائل (أ) بينما يغوص في السائل (ب). ماذا يمكن استنتاجه عن كثافة المواد الثلاث؟"
        *   **أسئلة سهلة ومتوسطة (${config.questionCount - config.hardQuestions} سؤالًا):** يجب أن تغطي هذه الأسئلة أساسيات المنهج وتتضمن:
            *   أسئلة تعتمد على التذكر المباشر للمصطلحات العلمية والتعريفات (مثال: "ما هي وحدة قياس الكتلة؟").
            *   أسئلة فهم أساسية تشرح الظواهر (مثال: "لماذا تصنع أسلاك الكهرباء من النحاس؟").
            *   أسئلة تطبيق مباشر للقوانين أو العلاقات البسيطة.

    4.  **تنوع الأسئلة:**
        *   تجنب تكرار نفس الفكرة أو صيغة السؤال.
        *   غطِّ جميع جوانب الموضوع المحدد في العنوان (${config.title}).
        *   استخدم مصطلحات علمية دقيقة ومتنوعة تغطي جوانب الموضوع، على سبيل المثال: الذرة، الجدول الدوري، الروابط الكيميائية (أيونية، تساهمية)، القوة الكهربية، المجال المغناطيسي، الجاذبية، الخلية (نباتية، حيوانية)، الميكروبات، النظام الشمسي، الكواكب، خسوف القمر.

    5.  **شروط التنسيق والإخراج:**
        *   كل سؤال يجب أن يحتوي على أربعة خيارات.
        *   خيار واحد فقط صحيح.
        *   يجب أن تكون الخيارات الأخرى (المشتتات) منطقية علميًا ولكنها خاطئة.
        *   الإخراج يجب أن يكون كائن JSON صالحًا تمامًا، بدون أي نصوص إضافية أو علامات \`\`\`json.
    `;

    const responseSchema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          questionText: {
            type: Type.STRING,
            description: "نص السؤال باللغة العربية.",
          },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "مصفوفة من أربعة خيارات نصية.",
          },
          correctAnswerIndex: {
            type: Type.INTEGER,
            description: "الفهرس الصفري للإجابة الصحيحة في مصفوفة الخيارات.",
          },
        },
        required: ["questionText", "options", "correctAnswerIndex"],
      },
    };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8, 
      },
    });

    const jsonString = response.text.trim();
    const questions = JSON.parse(jsonString);
    
    if (!Array.isArray(questions)) {
      throw new Error("API did not return an array of questions.");
    }

    return questions as Question[];
  } catch (error) {
    console.error("Error generating exam with Gemini:", error);
    throw new Error("Failed to generate the exam. Please try again later.");
  }
};