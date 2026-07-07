const fs = require('fs');

const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else if (dirPath.endsWith('.tsx') || dirPath.endsWith('.ts')) {
      callback(path.join(dir, f));
    }
  });
}

function processFiles() {
  const dirs = ['./app', './src'];
  
  dirs.forEach(dir => {
    walkDir(dir, filePath => {
      let content = fs.readFileSync(filePath, 'utf8');
      let changed = false;

      // Replace ComponentRegistry imports
      if (content.includes('ComponentRegistry')) {
        content = content.replace(/ComponentRegistry/g, 'SectionRegistry');
        changed = true;
      }

      // Replace config.spacing with tokens.spacing
      if (content.includes('config.spacing')) {
        content = content.replace(/config\.spacing/g, 'tokens.spacing');
        // Ensure { config, tokens } is extracted
        content = content.replace(/const \{ config \} = useTheme\(\);/g, 'const { config, tokens } = useTheme();');
        changed = true;
      }
      
      // Fix checkout paths
      if (filePath.includes('checkout')) {
        if (content.includes('../../../src/theme-engine/hooks/useCart')) {
          content = content.replace('../../../src/theme-engine/hooks/useCart', '../../src/theme-engine/hooks/useCart');
          changed = true;
        }
        if (content.includes('../../../src/theme-engine/core/ThemeProvider')) {
          content = content.replace('../../../src/theme-engine/core/ThemeProvider', '../../src/theme-engine/core/ThemeProvider');
          changed = true;
        }
        if (content.includes('items.map(item =>')) {
          content = content.replace('items.map(item =>', 'items.map((item: any) =>');
          changed = true;
        }
      }

      if (changed) {
        fs.writeFileSync(filePath, content);
        console.log('Updated ' + filePath);
      }
    });
  });
}

processFiles();
