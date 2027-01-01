const d='2027-01-01';
const google=(anchor,price)=>({type:'limited',surface:'Gemini Developer API · Standard paid tier',price,limits:'The pricing table lists free input/output subject to account and model limits. Batch, Flex and Priority services have distinct prices; tools may be charged separately. Rate limits are per project and depend on model and tier.',sources:[['Google','Exact model pricing from January 1','https://aistudio.google.com/docs/pricing#'+anchor,null,d],['Google','API rate limits','https://aistudio.google.com/docs/rate-limits',null,d]]});
const flash='US$1.50 input, US$7.50 output and US$0.15 cached input per million tokens; storage US$1 per million tokens per hour.';
export const jan1Prices={
 'gemini-3-8-flash':google('gemini-3.8-flash',flash),
 'gemini-3-6-flash':google('gemini-3.6-flash',flash),
 'gemini-3-8-flash-tts':google('gemini-3.8-flash-tts','US$1 per million text input tokens, US$18 per million audio output tokens (US$0.0045 per 10 seconds).'),
 'gemini-3-8-flash-lite-tts':google('gemini-3.8-flash-lite-tts','US$1 per million text input tokens, US$12 per million audio output tokens (US$0.003 per 10 seconds).'),
 'gemini-3-7-flash':{type:'paid',surface:'Google Cloud Model Garden · Standard',price:'US$1.50 input and US$7.50 output per million tokens, from January 1, 2027.',limits:'Google Cloud service terms and regional billing apply. Free usage allowance and quota not confirmed for this surface.',sources:[['Google Cloud','Model Garden pricing','https://cloud.google.com/model-garden/pricing',null,d]]}
};
