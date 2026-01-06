#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import { TradeoffAnalyzer } from './index.js';
import { exampleComparisons } from './examples/examples.js';

const program = new Command();
const analyzer = new TradeoffAnalyzer();

program
  .name('tradeoff')
  .description('Compare options and analyze trade-offs to make informed decisions')
  .version('1.0.0');

program
  .command('compare')
  .description('Compare two options interactively')
  .action(async () => {
    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'type',
        message: 'What would you like to compare?',
        choices: [
          { name: 'APIs', value: 'api' },
          { name: 'Cloud Services', value: 'cloud' },
          { name: 'Tech Stacks', value: 'stack' },
          { name: 'Custom Comparison', value: 'custom' }
        ]
      }
    ]);

    if (answers.type === 'custom') {
      await handleCustomComparison();
    } else {
      await handlePredefinedComparison(answers.type);
    }
  });

program
  .command('example <type>')
  .description('Run an example comparison (api, cloud, or stack)')
  .action((type) => {
    runExample(type);
  });

program
  .command('list-examples')
  .description('List all available example comparisons')
  .action(() => {
    console.log('\nAvailable examples:');
    console.log('  • api    - Compare REST API vs GraphQL');
    console.log('  • cloud  - Compare AWS Lambda vs Google Cloud Functions');
    console.log('  • stack  - Compare React vs Vue.js\n');
  });

async function handleCustomComparison() {
  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'option1Name',
      message: 'Name of first option:'
    },
    {
      type: 'input',
      name: 'option2Name',
      message: 'Name of second option:'
    },
    {
      type: 'input',
      name: 'comparisonType',
      message: 'What are you comparing? (e.g., "Databases", "Frameworks"):',
      default: 'Options'
    }
  ]);

  const option1 = { name: answers.option1Name };
  const option2 = { name: answers.option2Name };

  const { formatted } = analyzer.compareGeneric(option1, option2, answers.comparisonType);
  console.log(formatted);
  
  console.log('\n💡 Tip: For more detailed comparisons, provide structured data with attributes like:');
  console.log('   performance, cost, ease_of_use, scalability, etc.\n');
}

async function handlePredefinedComparison(type) {
  console.log(`\n📝 For detailed ${type} comparisons, use the example command:`);
  console.log(`   tradeoff example ${type}\n`);
  console.log('Or provide your own data programmatically.\n');
}

function runExample(type) {
  const example = exampleComparisons[type];
  
  if (!example) {
    console.error(`\n❌ Unknown example type: ${type}`);
    console.log('Run "tradeoff list-examples" to see available examples.\n');
    return;
  }

  let result;
  
  switch (type) {
    case 'api':
      result = analyzer.compareApis(example.option1, example.option2, example.constraints);
      break;
    case 'cloud':
      result = analyzer.compareCloudServices(example.option1, example.option2, example.constraints);
      break;
    case 'stack':
      result = analyzer.compareTechStacks(example.option1, example.option2, example.requirements);
      break;
  }

  console.log(result.formatted);
}

if (process.argv.length === 2) {
  program.help();
} else {
  program.parse();
}
