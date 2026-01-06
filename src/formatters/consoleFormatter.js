import chalk from 'chalk';

export class ConsoleFormatter {
  formatComparison(comparison, type) {
    let output = '';
    
    output += this.formatHeader(comparison, type);
    output += this.formatDimensions(comparison);
    output += this.formatTradeoffs(comparison);
    output += this.formatRecommendations(comparison);
    
    return output;
  }

  formatHeader(comparison, type) {
    const options = comparison.options || comparison.services || comparison.stacks || [];
    let header = '\n' + chalk.bold.cyan('═'.repeat(80)) + '\n';
    header += chalk.bold.white(`  ${type.toUpperCase()} COMPARISON\n`);
    header += chalk.bold.cyan('═'.repeat(80)) + '\n\n';
    
    if (options.length >= 2) {
      header += chalk.yellow('  Comparing:\n');
      header += chalk.white(`    • ${options[0].name}\n`);
      header += chalk.white(`    • ${options[1].name}\n\n`);
    }
    
    return header;
  }

  formatDimensions(comparison) {
    let output = chalk.bold.green('📊 ANALYSIS DIMENSIONS\n');
    output += chalk.gray('─'.repeat(80)) + '\n\n';
    
    const dimensions = comparison.dimensions || comparison.analysis || comparison.technicalFit || {};
    
    Object.entries(dimensions).forEach(([key, value]) => {
      output += this.formatDimension(key, value);
    });
    
    return output + '\n';
  }

  formatDimension(name, data) {
    let output = chalk.bold.white(`  ${this.formatKey(name)}:\n`);
    
    if (data.winner) {
      const winnerIcon = data.winner === 'tie' ? '⚖️' : '✓';
      output += chalk.gray(`    Winner: ${winnerIcon} ${data.winner}\n`);
    }
    
    if (data.details) {
      Object.entries(data.details).forEach(([key, value]) => {
        output += chalk.white(`    ${key}: ${value}\n`);
      });
    }
    
    if (data.impact) {
      output += chalk.yellow(`    Impact: ${data.impact}\n`);
    }
    
    output += '\n';
    return output;
  }

  formatTradeoffs(comparison) {
    const tradeoffs = comparison.tradeoffs || [];
    
    if (tradeoffs.length === 0) return '';
    
    let output = chalk.bold.magenta('⚖️  KEY TRADE-OFFS\n');
    output += chalk.gray('─'.repeat(80)) + '\n\n';
    
    tradeoffs.forEach((tradeoff, index) => {
      output += chalk.white(`  ${index + 1}. `);
      
      if (tradeoff.type) {
        output += chalk.bold(`${tradeoff.type}\n`);
      }
      
      if (tradeoff.description) {
        output += chalk.gray(`     ${tradeoff.description}\n`);
      }
      
      if (tradeoff.consideration) {
        output += chalk.yellow(`     💡 ${tradeoff.consideration}\n`);
      }
      
      if (tradeoff.mitigation) {
        output += chalk.green(`     🔧 ${tradeoff.mitigation}\n`);
      }
      
      output += '\n';
    });
    
    return output;
  }

  formatRecommendations(comparison) {
    const recommendations = comparison.recommendation || comparison.recommendations || comparison.decisionMatrix?.recommendation || [];
    
    if (!recommendations || recommendations.length === 0) return '';
    
    let output = chalk.bold.blue('💡 RECOMMENDATIONS\n');
    output += chalk.gray('─'.repeat(80)) + '\n\n';
    
    if (Array.isArray(recommendations)) {
      recommendations.forEach((rec, index) => {
        if (rec.scenario || rec.context) {
          output += chalk.bold.white(`  ${rec.scenario || rec.context}\n`);
          output += chalk.green(`    → ${rec.recommendation || rec.choice}\n`);
          output += chalk.gray(`      ${rec.reason || rec.reasoning}\n`);
          
          if (rec.caveat) {
            output += chalk.yellow(`      ⚠️  ${rec.caveat}\n`);
          }
          output += '\n';
        }
      });
    }
    
    return output;
  }

  formatKey(key) {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  }

  formatSummary(comparison) {
    let output = '\n' + chalk.bold.cyan('═'.repeat(80)) + '\n';
    output += chalk.bold.white('  DECISION SUMMARY\n');
    output += chalk.bold.cyan('═'.repeat(80)) + '\n\n';
    
    output += chalk.white('  Remember: There is rarely a "perfect" choice.\n');
    output += chalk.white('  The best option depends on your specific context, constraints,\n');
    output += chalk.white('  and priorities. Use this analysis to make an informed decision.\n\n');
    
    return output;
  }
}
