export class CloudServiceComparator {
  constructor(constraints = {}) {
    this.constraints = constraints;
  }

  compare(service1, service2) {
    return {
      services: [service1, service2],
      costAnalysis: this.analyzeCosts(service1, service2),
      technicalFit: this.analyzeTechnicalFit(service1, service2),
      operationalImpact: this.analyzeOperations(service1, service2),
      riskAssessment: this.assessRisks(service1, service2),
      decisionMatrix: this.buildDecisionMatrix(service1, service2)
    };
  }

  analyzeCosts(service1, service2) {
    return {
      dimension: 'Cost Structure',
      [service1.name]: {
        pricing: service1.pricingModel || 'Pay-as-you-go',
        estimatedMonthlyCost: service1.estimatedCost || 'Varies',
        costPredictability: service1.costPredictability || 'Medium',
        freeTeir: service1.freeTier || 'Limited'
      },
      [service2.name]: {
        pricing: service2.pricingModel || 'Pay-as-you-go',
        estimatedMonthlyCost: service2.estimatedCost || 'Varies',
        costPredictability: service2.costPredictability || 'Medium',
        freeTeir: service2.freeTier || 'Limited'
      },
      tradeoff: 'Lower upfront cost vs. predictable long-term expenses',
      recommendation: this.getCostRecommendation(service1, service2)
    };
  }

  getCostRecommendation(service1, service2) {
    const scenarios = [];
    
    if (this.constraints.budget === 'tight') {
      scenarios.push('Prioritize free tier and pay-as-you-go options');
    }
    
    if (this.constraints.scale === 'high') {
      scenarios.push('Consider reserved instances or committed use discounts');
    }
    
    return scenarios.length > 0 ? scenarios : ['Evaluate based on projected usage patterns'];
  }

  analyzeTechnicalFit(service1, service2) {
    return {
      dimension: 'Technical Capabilities',
      features: this.compareFeatures(service1, service2),
      performance: this.comparePerformance(service1, service2),
      integration: this.compareIntegration(service1, service2),
      flexibility: this.compareFlexibility(service1, service2)
    };
  }

  compareFeatures(service1, service2) {
    return {
      [service1.name]: service1.features || [],
      [service2.name]: service2.features || [],
      unique: {
        [service1.name]: this.getUniqueFeatures(service1, service2),
        [service2.name]: this.getUniqueFeatures(service2, service1)
      }
    };
  }

  getUniqueFeatures(serviceA, serviceB) {
    const featuresA = serviceA.features || [];
    const featuresB = serviceB.features || [];
    return featuresA.filter(f => !featuresB.includes(f));
  }

  comparePerformance(service1, service2) {
    return {
      [service1.name]: {
        latency: service1.latency || 'Not specified',
        throughput: service1.throughput || 'Not specified',
        availability: service1.availability || '99.9%'
      },
      [service2.name]: {
        latency: service2.latency || 'Not specified',
        throughput: service2.throughput || 'Not specified',
        availability: service2.availability || '99.9%'
      },
      impact: 'Critical for user-facing applications'
    };
  }

  compareIntegration(service1, service2) {
    return {
      [service1.name]: {
        ecosystem: service1.ecosystem || 'Standard',
        apis: service1.apiQuality || 'Good',
        sdks: service1.sdkSupport || 'Multiple languages'
      },
      [service2.name]: {
        ecosystem: service2.ecosystem || 'Standard',
        apis: service2.apiQuality || 'Good',
        sdks: service2.sdkSupport || 'Multiple languages'
      },
      consideration: 'Easier integration reduces development time'
    };
  }

  compareFlexibility(service1, service2) {
    return {
      [service1.name]: {
        customization: service1.customization || 'Medium',
        vendorLockIn: service1.vendorLockIn || 'Medium',
        portability: service1.portability || 'Medium'
      },
      [service2.name]: {
        customization: service2.customization || 'Medium',
        vendorLockIn: service2.vendorLockIn || 'Medium',
        portability: service2.portability || 'Medium'
      },
      tradeoff: 'Managed convenience vs. flexibility and portability'
    };
  }

  analyzeOperations(service1, service2) {
    return {
      dimension: 'Operational Considerations',
      [service1.name]: {
        managementOverhead: service1.managementOverhead || 'Medium',
        monitoring: service1.monitoring || 'Built-in',
        support: service1.support || 'Standard',
        sla: service1.sla || '99.9%'
      },
      [service2.name]: {
        managementOverhead: service2.managementOverhead || 'Medium',
        monitoring: service2.monitoring || 'Built-in',
        support: service2.support || 'Standard',
        sla: service2.sla || '99.9%'
      },
      impact: 'Affects team size and operational costs'
    };
  }

  assessRisks(service1, service2) {
    return {
      [service1.name]: this.identifyRisks(service1),
      [service2.name]: this.identifyRisks(service2),
      mitigation: this.suggestMitigation(service1, service2)
    };
  }

  identifyRisks(service) {
    const risks = [];
    
    if (service.vendorLockIn === 'High') {
      risks.push({
        type: 'Vendor Lock-in',
        severity: 'High',
        description: 'Difficult to migrate away from this service'
      });
    }
    
    if (service.maturity === 'Low') {
      risks.push({
        type: 'Maturity',
        severity: 'Medium',
        description: 'Service may have stability or feature gaps'
      });
    }
    
    if (service.costPredictability === 'Low') {
      risks.push({
        type: 'Cost Overruns',
        severity: 'Medium',
        description: 'Costs may be unpredictable at scale'
      });
    }

    return risks;
  }

  suggestMitigation(service1, service2) {
    return [
      'Use abstraction layers to reduce vendor lock-in',
      'Implement cost monitoring and alerts',
      'Start with pilot project before full commitment',
      'Maintain fallback options for critical services'
    ];
  }

  buildDecisionMatrix(service1, service2) {
    const criteria = ['cost', 'performance', 'ease_of_use', 'scalability', 'support'];
    const matrix = {};

    criteria.forEach(criterion => {
      matrix[criterion] = {
        [service1.name]: this.scoreService(service1, criterion),
        [service2.name]: this.scoreService(service2, criterion),
        weight: this.getWeight(criterion)
      };
    });

    return {
      matrix,
      weightedScores: this.calculateWeightedScores(service1, service2, matrix),
      recommendation: this.generateContextualRecommendation(service1, service2)
    };
  }

  scoreService(service, criterion) {
    const scores = service.scores || {};
    return scores[criterion] || 5;
  }

  getWeight(criterion) {
    const weights = this.constraints.weights || {};
    return weights[criterion] || 1.0;
  }

  calculateWeightedScores(service1, service2, matrix) {
    let score1 = 0, score2 = 0, totalWeight = 0;

    Object.values(matrix).forEach(criterion => {
      score1 += criterion[service1.name] * criterion.weight;
      score2 += criterion[service2.name] * criterion.weight;
      totalWeight += criterion.weight;
    });

    return {
      [service1.name]: (score1 / totalWeight).toFixed(2),
      [service2.name]: (score2 / totalWeight).toFixed(2)
    };
  }

  generateContextualRecommendation(service1, service2) {
    return [
      {
        context: 'For startups with limited budget',
        choice: 'Choose service with better free tier and pay-as-you-go pricing',
        reasoning: 'Minimize upfront costs while maintaining flexibility'
      },
      {
        context: 'For enterprise with compliance requirements',
        choice: 'Choose service with better SLA and support',
        reasoning: 'Reliability and support are critical for compliance'
      },
      {
        context: 'For rapid prototyping',
        choice: 'Choose service with easier integration and better documentation',
        reasoning: 'Speed of development is the priority'
      },
      {
        context: 'For long-term production use',
        choice: 'Choose service with lower vendor lock-in and better portability',
        reasoning: 'Maintain flexibility for future changes'
      }
    ];
  }
}
