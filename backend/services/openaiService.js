import OpenAI from 'openai';

function getOpenAI() {
  const key = (process.env.OPENAI_API_KEY || '').trim();
  if (!key) throw new Error('OpenAI API 키가 설정되지 않았습니다. .env 파일을 확인하세요.');
  return new OpenAI({ apiKey: key });
}

/**
 * 뉴스 목록을 OpenAI로 분석 (요약, 키워드, 감정, 카테고리, 트렌드)
 * @param {Array} newsItems - 네이버 API 뉴스 아이템
 * @returns {Promise<object>} 분석 결과
 */
export async function analyzeNews(newsItems) {
  if (!newsItems || newsItems.length === 0) {
    return {
      summary: '분석할 뉴스가 없습니다.',
      keywords: [],
      sentiment: { overall: '중립', context: '' },
      category: '기타',
      trendInsights: '',
    };
  }

  const newsText = newsItems
    .map((item, i) => {
      const title = (item.title || '').replace(/<[^>]+>/g, '');
      const desc = (item.description || '').replace(/<[^>]+>/g, '');
      return `[${i + 1}] 제목: ${title}\n내용: ${desc}`;
    })
    .join('\n\n');

  const systemPrompt = `당신은 뉴스 분석 전문가입니다. 주어진 뉴스 목록을 분석하여 아래 JSON 형식으로만 응답하세요. 다른 설명 없이 JSON만 출력합니다.

응답 형식:
{
  "summary": "3~5문장으로 전체 뉴스 요약",
  "keywords": [
    { "word": "키워드1", "importance": "high" },
    { "word": "키워드2", "importance": "medium" }
  ],
  "sentiment": {
    "overall": "긍정|부정|중립",
    "context": "맥락 기반 감정 설명"
  },
  "category": "정치|경제|사회|문화|IT|스포츠|국제|기타",
  "trendInsights": "트렌드 인사이트: 반복 키워드, 주요 이슈, 흐름 요약"
}

- keywords: 중요도 기반 상위 5~10개, importance는 high/medium/low
- sentiment: 맥락을 고려한 감정 판단
- category: 가장 적합한 단일 카테고리
- trendInsights: 2~3문장으로 핵심 트렌드 설명`;

  const userPrompt = `다음 뉴스 목록을 분석해 주세요:\n\n${newsText}`;

  const openai = getOpenAI();
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error('OpenAI 응답이 비어 있습니다.');
  }

  try {
    return JSON.parse(content);
  } catch {
    throw new Error('OpenAI 응답 JSON 파싱 실패');
  }
}
