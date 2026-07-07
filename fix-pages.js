const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  if (!fs.existsSync(dir)) return;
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
  walkDir('./app', filePath => {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // Replace manual themeRegistry loading with useTheme
    if (content.includes('themeRegistry.getTheme') && filePath.includes('page.tsx')) {
      content = content.replace(/import \{ themeRegistry \} from '.*?ThemeRegistry';\n?/g, '');
      content = content.replace(/const theme = themeRegistry\.getTheme\([^)]+\);/g, 'const { config, tokens } = useTheme();');
      
      // Add useTheme import if not there
      if (!content.includes('useTheme')) {
        content = `import { useTheme } from '../../../src/theme-engine/core/ThemeProvider';\n` + content;
      }
      
      // Replace theme.config with config
      content = content.replace(/theme\.config/g, 'config');
      changed = true;
    }
    
    // Fix SectionRegistry['Header'] -> SectionRegistry.header
    if (content.includes("SectionRegistry['Header']")) {
      content = content.replace(/SectionRegistry\['Header'\]/g, 'SectionRegistry.header');
      changed = true;
    }
    if (content.includes("SectionRegistry['Footer']")) {
      content = content.replace(/SectionRegistry\['Footer'\]/g, 'SectionRegistry.footer');
      changed = true;
    }

    if (changed) {
      fs.writeFileSync(filePath, content);
      console.log('Fixed ' + filePath);
    }
  });
}

processFiles();
