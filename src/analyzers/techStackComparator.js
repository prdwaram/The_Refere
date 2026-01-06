export class TechStackComparator {
  constructor(requirements = {}) {
    this.requirements = requirements;
  }

  compare(stack1, stack2) {
    return {
      stacks: [stack1, stack2],
      analysis: this.analyzeStacks(stack1, stack2),
      fitScore: this.calculateFitScore(stack1, stack2),
      tradeoffs: this.identifyTradeoffs(stack1, stack2),
      recommendations: this.generateRecommendations(stack1, stack2)
    };
  }

  analyzeStacks(stack1, stack2) {
    return {
      teamExpertise: this.analyzeTeamFit(stack1, stack2),
      projectType: this.analyzeProjectFit(stack1, stack2),
      timeToMarket: this.analyzeSpeed(stack1, stack2),
      maintenance: this.analyzeMaintenance(stack1, stack2),
      hiring: this.analyzeHiring(stack1, stack2),
      community: this.analyzeCommunity(stack1, stack2)
    };
  }

  analyzeTeamFit(stack1, stack2) {
    return {
      dimension: 'Team Expertise Match',
      [stack1.name]: {
        score: stack1.teamFamiliarity || 0,
        notes: stack1.learningCurve || 'Standard learning curve'
      },
      [stack2.name]: {
        score: stack2.teamFamiliarity || 0,
        notes: stack2.learningCurve || 'Standard learning curve'
      },
      impact: 'Critical - affects velocity and code quality'
    };
  }

  analyzeProjectFit(stack1, stack2) {
    return {
      dimension: 'Project Type Alignment',
      [stack1.name]: stack1.bestFor || 'General purpose',
      [stack2.name]: stack2.bestFor || 'General purpose',
      impact: 'High - using the right tool for the job matters'
    };
  }

  analyzeSpeed(stack1, stack2) {
    return {
      dimension: 'Time to Market',
      [stack1.name]: {
        initial: stack1.initialSpeed || 'Medium',
        longTerm: stack1.longTermSpeed || 'Medium'
      },
      [stack2.name]: {
        initial: stack2.initialSpeed || 'Medium',
        longTerm: stack2.longTermSpeed || 'Medium'
      },
      impact: 'Critical for startups, Medium for established products'
    };
  }

  analyzeMaintenance(stack1, stack2) {
    return {
      dimension: 'Long-term Maintenance',
      [stack1.name]: stack1.maintenance || 'Standard',
      [stack2.name]: stack2.maintenance || 'Standard',
      impact: 'High - affects total cost of ownership'
    };
  }

  analyzeHiring(stack1, stack2) {
    return {
      dimension: 'Talent Availability',
      [stack1.name]: stack1.talentPool || 'Medium',
      [stack2.name]: stack2.talentPool || 'Medium',
      impact: 'High for growing teams, Low for stable teams'
    };
  }

  analyzeCommunity(stack1, stack2) {
    return {
      dimension: 'Community & Ecosystem',
      [stack1.name]: stack1.community || 'Active',
      [stack2.name]: stack2.community || 'Active',
      impact: 'Medium - affects problem-solving speed'
    };
  }

  calculateFitScore(stack1, stack2) {
    const weights = {
      teamFamiliarity: 0.25,
      projectFit: 0.20,
      speed: 0.15,
      maintenance: 0.15,
      talentPool: 0.15,
      community: 0.10
    };

    const score1 = this.calculateWeightedScore(stack1, weights);
    const score2 = this.calculateWeightedScore(stack2, weights);

    return {
      [stack1.name]: score1,
      [stack2.name]: score2,
      difference: Math.abs(score1 - score2),
      interpretation: this.interpretScoreDifference(score1, score2)
    };
  }

  calculateWeightedScore(stack, weights) {
    let score = 0;
    score += (stack.teamFamiliarity || 5) * weights.teamFamiliarity;
    score += (stack.projectFitScore || 5) * weights.projectFit;
    score += (stack.speedScore || 5) * weights.speed;
    score += (stack.maintenanceScore || 5) * weights.maintenance;
    score += (stack.talentScore || 5) * weights.talentPool;
    score += (stack.communityScore || 5) * weights.community;
    return score;
  }

  interpretScoreDifference(score1, score2) {
    const diff = Math.abs(score1 - score2);
    if (diff < 0.5) return 'Very close - either choice is reasonable';
    if (diff < 1.0) return 'Slight advantage - consider specific priorities';
    if (diff < 2.0) return 'Clear advantage - strong recommendation';
    return 'Significant advantage - highly recommended';
  }

  identifyTradeoffs(stack1, stack2) {
    const tradeoffs = [];

    if (stack1.initialSpeed === 'Fast' && stack1.longTermSpeed === 'Slow') {
      tradeoffs.push({
        stack: stack1.name,
        tradeoff: 'Fast initial development but slower long-term velocity',
        mitigation: 'Invest in architecture and testing early'
      });
    }

    if (stack2.teamFamiliarity < 5 && stack2.projectFitScore > 7) {
      tradeoffs.push({
        stack: stack2.name,
        tradeoff: 'Better fit for project but requires team upskilling',
        mitigation: 'Plan for training time and pair programming'
      });
    }

    return tradeoffs;
  }

  generateRecommendations(stack1, stack2) {
    return {
      shortTerm: this.getShortTermRecommendation(stack1, stack2),
      longTerm: this.getLongTermRecommendation(stack1, stack2),
      hybrid: this.getHybridApproach(stack1, stack2)
    };
  }

  getShortTermRecommendation(stack1, stack2) {
    const s1Speed = stack1.initialSpeed === 'Fast' ? 2 : (stack1.initialSpeed === 'Medium' ? 1 : 0);
    const s2Speed = stack2.initialSpeed === 'Fast' ? 2 : (stack2.initialSpeed === 'Medium' ? 1 : 0);
    
    return {
      choice: s1Speed > s2Speed ? stack1.name : stack2.name,
      reason: 'Optimized for fastest time to market',
      caveat: 'May incur technical debt'
    };
  }

  getLongTermRecommendation(stack1, stack2) {
    const s1Long = (stack1.maintenanceScore || 5) + (stack1.communityScore || 5);
    const s2Long = (stack2.maintenanceScore || 5) + (stack2.communityScore || 5);
    
    return {
      choice: s1Long > s2Long ? stack1.name : stack2.name,
      reason: 'Optimized for sustainability and maintainability',
      caveat: 'May require more upfront investment'
    };
  }

  getHybridApproach(stack1, stack2) {
    return {
      suggestion: `Consider using ${stack1.name} for ${stack1.bestFor} and ${stack2.name} for ${stack2.bestFor}`,
      reason: 'Leverage strengths of both stacks',
      caveat: 'Increases complexity and requires polyglot team'
    };
  }
}
