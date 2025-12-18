
export interface KnowledgePoint {
  title: string;
  content: string;
}

export interface Question {
  id: string;
  text: string;
  imageUri?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ExamSection {
  id: string;
  name: string;
  fullName: string;
  description: string;
  difficulty: 'Simple' | 'Medium' | 'Hard';
  priority: number;
  tips: string[];
  icon: string;
  knowledgePoints: KnowledgePoint[];
  commonModules: string[];
  techniques: string[];
  mustMemorize?: string[];
  questions: Question[];
  year?: string; // 新增：年份
  region?: string; // 新增：地域
}

export interface UserProfile {
  dailyTime: number;
  background: string;
  examDate: string;
  strengths: string[];
}

export interface StudyPlanStage {
  title: string;
  duration: string;
  focus: string[];
  resources: string;
}

export interface AIRootResponse {
  advice: string;
  stages: StudyPlanStage[];
}
