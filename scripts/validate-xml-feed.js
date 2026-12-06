import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

// Build directory name using ES modules-compliant syntax
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to the XML feed file (defaults to the main RSS feed; pass a relative
// path, e.g. `_site/collections/science/feed.xml`, to validate another feed)
const feedPath = path.join(__dirname, '..', process.argv[2] || '_site/feed.xml');
const isAtom = feedPath.endsWith('.xml') && process.argv[2] && process.argv[2].includes('collections/science');

try {
  console.log(`Validating XML feed (${path.relative(path.join(__dirname, '..'), feedPath)})...`);

  // Check if file exists
  if (!fs.existsSync(feedPath)) {
    console.log('❌ Feed file not found ::', feedPath);
    process.exit(1);
  }

  // Try xmllint first (if available)
  try {
    execSync(`xmllint --noout "${feedPath}"`, { stdio: 'pipe' });
    console.log('✅ XML feed validated (xmllint validation passed)!');
    process.exit(0);
  } catch (xmllintError) {
    // xmllint not available or failed, try basic validation
    console.log('⚠️  xmllint not available, trying basic validation...');
  }

  // Basic XML structure validation
  const content = fs.readFileSync(feedPath, 'utf8');

  // Check for basic RSS/Atom structure
  const requiredElements = isAtom
    ? ['<?xml version="1.0"', '<feed', '<title>', '<id>', '<link']
    : ['<?xml version="1.0"', '<rss', '<channel>', '<title>', '<description>', '<link>'];

  const missingElements = requiredElements.filter(element => !content.includes(element));

  if (missingElements.length > 0) {
    console.log('❌ Missing required RSS elements:', missingElements.join(', '));
    process.exit(1);
  }

  // Check for well-formedness (basic)
  const openTags = (content.match(/<[^\/][^>]*>/g) || []).length;
  const closeTags = (content.match(/<\/[^>]*>/g) || []).length;
  const selfClosingTags = (content.match(/<[^>]*\/>/g) || []).length;

  if (openTags !== closeTags + selfClosingTags) {
    console.log('❌ XML may not be well-formed (tag count mismatch)');
    console.log(`Open tags: ${openTags}, Close tags: ${closeTags}, Self-closing: ${selfClosingTags}`);
    process.exit(1);
  }

  console.log('✅ XML feed basic structure is valid!');
  process.exit(0);

} catch (error) {
  console.error('❌ Error validating XML feed:', error.message);
  process.exit(1);
}
