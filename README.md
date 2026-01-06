# Trade-off Analyzer

A CLI tool that compares options and explains trade-offs to help you make informed decisions. Instead of giving you a single "best" answer, it analyzes multiple dimensions, identifies trade-offs, and provides context-specific recommendations.

## Features

- **Multi-dimensional Analysis**: Compare options across performance, cost, ease of use, scalability, and more
- **Trade-off Identification**: Understand what you gain and lose with each choice
- **Context-aware Recommendations**: Get suggestions based on different scenarios (startup, enterprise, cost-sensitive, etc.)
- **Multiple Comparison Types**:
  - APIs (REST vs GraphQL, etc.)
  - Cloud Services (AWS vs GCP vs Azure)
  - Tech Stacks (React vs Vue, Node vs Python, etc.)
  - Custom comparisons

## Installation

```bash
npm install
```

## Usage

### Interactive Mode

```bash
npm start compare
```

This will guide you through an interactive comparison process.

### Example Comparisons

Run pre-configured examples to see the tool in action:

```bash
# Compare REST API vs GraphQL
npm run start example api

# Compare AWS Lambda vs Google Cloud Functions
npm run start example cloud

# Compare React vs Vue.js
npm run start example stack
```

### List Available Examples

```bash
npm run start list-examples
```

## Programmatic Usage

```javascript
import { TradeoffAnalyzer } from './src/index.js';

const analyzer = new TradeoffAnalyzer();

// Compare APIs
const api1 = {
  name: 'REST API',
  performance: 8,
  cost: 7,
  easeOfUse: 9,
  scalability: 7
};

const api2 = {
  name: 'GraphQL',
  performance: 7,
  cost: 6,
  easeOfUse: 6,
  scalability: 8
};

const result = analyzer.compareApis(api1, api2);
console.log(result.formatted);
```

## Comparison Dimensions

### API Comparison
- Performance
- Cost
- Ease of Use
- Scalability
- Ecosystem
- Documentation

### Cloud Service Comparison
- Cost Structure & Predictability
- Technical Capabilities
- Performance & Availability
- Integration & Ecosystem
- Operational Overhead
- Risk Assessment

### Tech Stack Comparison
- Team Expertise Match
- Project Type Alignment
- Time to Market
- Long-term Maintenance
- Talent Availability
- Community Support

## Output Format

The tool provides:

1. **Analysis Dimensions**: Detailed comparison across multiple criteria
2. **Key Trade-offs**: What you gain vs what you lose
3. **Recommendations**: Context-specific suggestions for different scenarios
4. **Decision Summary**: Guidance on making the final choice

## Philosophy

This tool is built on the principle that there's rarely a "perfect" choice in technology decisions. Every option involves trade-offs, and the best choice depends on your specific:

- Context (startup vs enterprise)
- Constraints (budget, time, team size)
- Priorities (speed vs scalability, cost vs performance)
- Requirements (compliance, scale, features)

The goal is to help you understand these trade-offs and make an informed decision that aligns with your needs.

## Examples

See the `src/examples/examples.js` file for detailed example data structures.

## License

MIT
