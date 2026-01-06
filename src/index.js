import { ApiComparator } from './analyzers/apiComparator.js';
import { TechStackComparator } from './analyzers/techStackComparator.js';
import { CloudServiceComparator } from './analyzers/cloudServiceComparator.js';
import { ConsoleFormatter } from './formatters/consoleFormatter.js';

export class TradeoffAnalyzer {
  constructor() {
    this.formatter = new ConsoleFormatter();
  }

  compareApis(api1, api2, constraints = {}) {
    const comparator = new ApiComparator(constraints);
    const result = comparator.compare(api1, api2);
    return {
      result,
      formatted: this.formatter.formatComparison(result, 'API') + this.formatter.formatSummary(result)
    };
  }

  compareTechStacks(stack1, stack2, requirements = {}) {
    const comparator = new TechStackComparator(requirements);
    const result = comparator.compare(stack1, stack2);
    return {
      result,
      formatted: this.formatter.formatComparison(result, 'Tech Stack') + this.formatter.formatSummary(result)
    };
  }

  compareCloudServices(service1, service2, constraints = {}) {
    const comparator = new CloudServiceComparator(constraints);
    const result = comparator.compare(service1, service2);
    return {
      result,
      formatted: this.formatter.formatComparison(result, 'Cloud Service') + this.formatter.formatSummary(result)
    };
  }

  compareGeneric(option1, option2, type = 'Options') {
    const result = {
      options: [option1, option2],
      dimensions: this.analyzeGenericDimensions(option1, option2),
      tradeoffs: this.identifyGenericTradeoffs(option1, option2),
      recommendation: this.generateGenericRecommendation(option1, option2)
    };
    
    return {
      result,
      formatted: this.formatter.formatComparison(result, type) + this.formatter.formatSummary(result)
    };
  }

  analyzeGenericDimensions(option1, option2) {
    const dimensions = {};
    const allKeys = new Set([...Object.keys(option1), ...Object.keys(option2)]);
    
    allKeys.forEach(key => {
      if (key !== 'name' && typeof option1[key] !== 'object' && typeof option2[key] !== 'object') {
        dimensions[key] = {
          details: {
            [option1.name]: option1[key] || 'Not specified',
            [option2.name]: option2[key] || 'Not specified'
          }
        };
      }
    });
    
    return dimensions;
  }

  identifyGenericTradeoffs(option1, option2) {
    return [
      {
        type: 'general-comparison',
        description: `Compare ${option1.name} vs ${option2.name} based on your specific needs`,
        consideration: 'Evaluate which attributes matter most for your use case'
      }
    ];
  }

  generateGenericRecommendation(option1, option2) {
    return [
      {
        scenario: 'General guidance',
        recommendation: 'Choose based on your priorities',
        reason: 'Both options have different strengths - align with your requirements'
      }
    ];
  }
}

export { ApiComparator, TechStackComparator, CloudServiceComparator, ConsoleFormatter };
