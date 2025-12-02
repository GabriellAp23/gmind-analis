export interface AnalysisResult {
  transcription: string;
  analysis: {
    selling_techniques: string;
    storytelling: string;
    consumer_psychology: string;
    structure_analysis: string; // AIDA, PAS, etc.
    tone_of_voice: string;
    emotional_journey: string;
    visual_strength: string;
    engagement_elements: string;
    mental_triggers: string;
  };
  main_copy: string;
  hooks: string[];
  variations: {
    short_30_45s: string;
    very_short_15s: string;
    long_60_90s: string;
    emotional: string;
    aggressive_ads: string;
    ugc_natural: string;
    tiktok_viral: string;
    aida_framework: string;
    pas_framework: string;
    user_review_style: string;
  };
  video_ideas: Array<{
    title: string;
    description: string;
  }>;
  ad_diagnosis: {
    flaws: string[];
    improvements: string[];
    copy_weaknesses: string[];
    performance_adjustments: string[];
    ctr_cpm_optimization: string;
    alternative_ctas: string[];
  };
  summary: {
    objective: string;
    strong_point: string;
    weak_point: string;
    immediate_recommendation: string;
    optimized_offer: string;
  };
}

export enum InputMode {
  TEXT = 'TEXT',
  FILE = 'FILE'
}
