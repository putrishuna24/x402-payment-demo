import { x402Fetch } from './client';

// Example 1: Web Search
async function webSearch() {
  const response = await x402Fetch(
    'https://stableenrich.dev/api/exa/search',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: 'latest AI agent frameworks 2026',
        numResults: 5,
      }),
    }
  );

  const data = await response.json();
  console.log('Search results:', data);
}

// Example 2: People Enrichment
async function enrichPerson() {
  const response = await x402Fetch(
    'https://stableenrich.dev/api/pdl/people-enrich',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        linkedinUrl: 'https://linkedin.com/in/example',
      }),
    }
  );

  const data = await response.json();
  console.log('Person data:', data);
}

// Example 3: Generate Image
async function generateImage() {
  const response = await x402Fetch(
    'https://stablestudio.dev/api/generate/gpt-image-1.5',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: 'A futuristic robot reading a book',
        size: '1024x1024',
      }),
    }
  );

  const data = await response.json();
  console.log('Image URL:', data.imageUrl);
}

// Run examples
async function main() {
  console.log('🚀 Running x402 payment demos...\n');

  await webSearch();
  await enrichPerson();
  await generateImage();

  console.log('\n✅ All demos completed!');
}

main().catch(console.error);
