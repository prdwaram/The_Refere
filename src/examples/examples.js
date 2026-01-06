export const exampleComparisons = {
  api: {
    option1: {
      name: 'REST API',
      performance: 8,
      cost: 7,
      easeOfUse: 9,
      scalability: 7,
      ecosystem: 10,
      documentation: 9
    },
    option2: {
      name: 'GraphQL',
      performance: 7,
      cost: 6,
      easeOfUse: 6,
      scalability: 8,
      ecosystem: 7,
      documentation: 7
    },
    constraints: {
      priority: 'ease_of_use',
      team_size: 'small'
    }
  },

  cloud: {
    option1: {
      name: 'AWS Lambda',
      pricingModel: 'Pay per request',
      estimatedCost: '$20-200/month',
      costPredictability: 'Medium',
      freeTier: '1M requests/month',
      features: ['Auto-scaling', 'Event-driven', 'Multiple runtimes', 'VPC support'],
      latency: '100-200ms cold start',
      throughput: 'High',
      availability: '99.95%',
      ecosystem: 'Extensive AWS integration',
      apiQuality: 'Excellent',
      sdkSupport: 'All major languages',
      customization: 'High',
      vendorLockIn: 'High',
      portability: 'Low',
      managementOverhead: 'Low',
      monitoring: 'CloudWatch built-in',
      support: 'Enterprise available',
      sla: '99.95%',
      maturity: 'High',
      scores: {
        cost: 7,
        performance: 7,
        ease_of_use: 8,
        scalability: 9,
        support: 9
      }
    },
    option2: {
      name: 'Google Cloud Functions',
      pricingModel: 'Pay per invocation',
      estimatedCost: '$15-180/month',
      costPredictability: 'Medium',
      freeTier: '2M requests/month',
      features: ['Auto-scaling', 'Event-driven', 'Multiple runtimes', 'Cloud integration'],
      latency: '80-150ms cold start',
      throughput: 'High',
      availability: '99.95%',
      ecosystem: 'Strong GCP integration',
      apiQuality: 'Excellent',
      sdkSupport: 'Major languages',
      customization: 'Medium',
      vendorLockIn: 'Medium',
      portability: 'Medium',
      managementOverhead: 'Low',
      monitoring: 'Cloud Monitoring built-in',
      support: 'Enterprise available',
      sla: '99.95%',
      maturity: 'High',
      scores: {
        cost: 8,
        performance: 8,
        ease_of_use: 8,
        scalability: 9,
        support: 8
      }
    },
    constraints: {
      budget: 'moderate',
      scale: 'medium'
    }
  },

  stack: {
    option1: {
      name: 'React',
      teamFamiliarity: 8,
      learningCurve: 'Moderate - JSX and hooks require adjustment',
      bestFor: 'Complex SPAs, large-scale applications',
      initialSpeed: 'Medium',
      longTermSpeed: 'Fast',
      maintenance: 'Good - strong typing with TypeScript',
      talentPool: 'Very large',
      community: 'Massive - backed by Meta',
      projectFitScore: 8,
      speedScore: 7,
      maintenanceScore: 8,
      talentScore: 9,
      communityScore: 10
    },
    option2: {
      name: 'Vue.js',
      teamFamiliarity: 6,
      learningCurve: 'Gentle - template syntax is familiar',
      bestFor: 'Progressive enhancement, medium-sized apps',
      initialSpeed: 'Fast',
      longTermSpeed: 'Fast',
      maintenance: 'Excellent - clear structure',
      talentPool: 'Growing',
      community: 'Strong - independent',
      projectFitScore: 7,
      speedScore: 8,
      maintenanceScore: 9,
      talentScore: 7,
      communityScore: 8
    },
    requirements: {
      project_type: 'web_app',
      team_experience: 'intermediate'
    }
  }
};
