import OpenAI from 'openai';

function getOpenAI() {
  const key = (process.env.OPENAI_API_KEY || '').trim();
  if (!key) throw new Error('OPENAI_API_KEY 환경변수를 설정하세요.');
  return new OpenAI({ apiKey: key });
}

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

  const systemPrompt = `당신은 뉴스 분석 전문가입니다. 주어진 뉴스 목록을 분석하여 아래 JSON 형식으로만 응답하세요.
{
  "summary": "3~5문장으로 전체 뉴스 요약",
  "keywords": [{"word": "키워드1", "importance": "high"}],
  "sentiment": {"overall": "긍정|부정|중립", "context": "맥락 설명"},
  "category": "정치|경제|사회|문화|IT|스포츠|국제|기타",
  "trendInsights": "트렌드 인사이트"
}`;

  const openai = getOpenAI();
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `다음 뉴스 목록을 분석해 주세요:\n\n${newsText}` },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) throw new Error('OpenAI 응답이 비어 있습니다.');
  return JSON.parse(content);
}
