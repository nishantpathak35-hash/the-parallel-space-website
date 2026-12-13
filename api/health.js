export default function handler(req, res) {
  res.status(200).json({
    status: 'ok',
    company: 'The Parallel Space Private Limited',
    cin: 'U74102UW2026PTC262271',
    runtime: 'vercel-serverless',
    timestamp: new Date().toISOString()
  });
}
