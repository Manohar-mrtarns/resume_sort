// Advanced AI Resume Analysis Utility
// Enhanced algorithm with multiple scoring factors and detailed insights

// Enhanced keyword extraction with better normalization
const extractKeywords = (text) => {
  if (!text) return [];
  
  const stopWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
    'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
    'should', 'could', 'may', 'might', 'must', 'can', 'this', 'that',
    'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they',
    'am', 'been', 'being', 'both', 'each', 'few', 'more', 'most', 'other',
    'some', 'such', 'than', 'too', 'very', 'own', 'same', 'so', 'then',
    'there', 'when', 'where', 'which', 'who', 'why', 'how', 'all', 'any',
    'because', 'before', 'after', 'above', 'below', 'between', 'through',
    'during', 'under', 'again', 'further', 'once', 'here', 'just', 'now',
    'only', 'over', 'also', 'back', 'even', 'still', 'well', 'down', 'out',
    'using', 'used', 'use', 'work', 'worked', 'working', 'include', 'including',
    'such', 'make', 'made', 'making', 'get', 'got', 'getting', 'take', 'took'
  ]);

  // Normalize text - handle special characters and preserve important terms
  const normalizedText = text.toLowerCase()
    .replace(/\n/g, ' ')  // Replace newlines with spaces
    .replace(/[^\w\s+#.-]/g, ' ')  // Keep +, #, ., - for tech terms (C++, C#, Node.js, etc.)
    .replace(/\s+/g, ' ')  // Multiple spaces to single space
    .trim();

  // Extract words and phrases
  const words = normalizedText
    .split(/\s+/)
    .filter(word => {
      // Remove stop words
      if (stopWords.has(word)) return false;
      // Keep words with at least 2 characters
      if (word.length < 2) return false;
      // Keep technical terms with special chars
      if (word.includes('+') || word.includes('#') || word.includes('.')) return true;
      // Keep alphanumeric words
      return /^[a-z0-9]+$/.test(word);
    });

  // Also extract important 2-word phrases (bigrams)
  const bigrams = [];
  for (let i = 0; i < words.length - 1; i++) {
    const phrase = `${words[i]} ${words[i + 1]}`;
    // Only keep meaningful bigrams
    if (!stopWords.has(words[i]) && !stopWords.has(words[i + 1])) {
      bigrams.push(phrase);
    }
  }

  // Combine words and bigrams, remove duplicates
  return [...new Set([...words, ...bigrams])];
};

// Calculate word frequency
const calculateWordFrequency = (words) => {
  const frequency = {};
  words.forEach(word => {
    frequency[word] = (frequency[word] || 0) + 1;
  });
  return frequency;
};

// Calculate cosine similarity
const cosineSimilarity = (vec1, vec2) => {
  const allWords = new Set([...Object.keys(vec1), ...Object.keys(vec2)]);
  
  let dotProduct = 0;
  let mag1 = 0;
  let mag2 = 0;

  allWords.forEach(word => {
    const val1 = vec1[word] || 0;
    const val2 = vec2[word] || 0;
    
    dotProduct += val1 * val2;
    mag1 += val1 * val1;
    mag2 += val2 * val2;
  });

  if (mag1 === 0 || mag2 === 0) return 0;
  
  return dotProduct / (Math.sqrt(mag1) * Math.sqrt(mag2));
};

// Enhanced skill extraction with categories and weights
const extractSkills = (text) => {
  const skillsDatabase = {
    // Programming Languages (High Priority)
    programming: [
      'javascript', 'python', 'java', 'typescript', 'c++', 'c#', 'go', 'rust',
      'ruby', 'php', 'swift', 'kotlin', 'scala', 'r', 'matlab', 'perl',
      'objective-c', 'dart', 'elixir', 'haskell', 'lua', 'groovy', 'shell'
    ],
    // Frontend Technologies
    frontend: [
      'react', 'angular', 'vue', 'svelte', 'nextjs', 'nuxt', 'gatsby',
      'html', 'html5', 'css', 'css3', 'sass', 'scss', 'less', 'tailwind',
      'bootstrap', 'material ui', 'chakra ui', 'styled components', 'webpack',
      'vite', 'parcel', 'redux', 'mobx', 'zustand', 'jquery', 'backbone'
    ],
    // Backend Technologies
    backend: [
      'node', 'nodejs', 'express', 'nestjs', 'fastify', 'koa', 'django',
      'flask', 'fastapi', 'spring', 'spring boot', 'hibernate', 'laravel',
      'symfony', 'rails', 'asp.net', '.net core', 'graphql', 'rest api',
      'grpc', 'websocket', 'microservices', 'serverless', 'lambda'
    ],
    // Databases
    databases: [
      'mongodb', 'mysql', 'postgresql', 'redis', 'elasticsearch', 'cassandra',
      'dynamodb', 'firebase', 'supabase', 'oracle', 'sql server', 'mariadb',
      'sqlite', 'neo4j', 'couchdb', 'influxdb', 'timescaledb', 'cockroachdb'
    ],
    // Cloud & DevOps
    cloud: [
      'aws', 'azure', 'gcp', 'google cloud', 'heroku', 'netlify', 'vercel',
      'digitalocean', 'linode', 'cloudflare', 'docker', 'kubernetes', 'k8s',
      'jenkins', 'gitlab ci', 'github actions', 'circleci', 'travis ci',
      'terraform', 'ansible', 'puppet', 'chef', 'vagrant', 'ci/cd', 'devops'
    ],
    // AI/ML & Data Science
    aiml: [
      'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'keras',
      'scikit-learn', 'pandas', 'numpy', 'opencv', 'nlp', 'computer vision',
      'neural networks', 'data science', 'data analysis', 'big data', 'hadoop',
      'spark', 'kafka', 'airflow', 'mlops', 'hugging face', 'langchain'
    ],
    // Mobile Development
    mobile: [
      'react native', 'flutter', 'ionic', 'xamarin', 'android', 'ios',
      'swift ui', 'jetpack compose', 'kotlin multiplatform', 'cordova'
    ],
    // Testing & Quality
    testing: [
      'jest', 'mocha', 'chai', 'cypress', 'selenium', 'playwright', 'puppeteer',
      'junit', 'pytest', 'unittest', 'testng', 'cucumber', 'tdd', 'bdd',
      'integration testing', 'unit testing', 'e2e testing', 'load testing'
    ],
    // Tools & Platforms
    tools: [
      'git', 'github', 'gitlab', 'bitbucket', 'jira', 'confluence', 'slack',
      'trello', 'asana', 'notion', 'figma', 'sketch', 'adobe xd', 'postman',
      'insomnia', 'swagger', 'vscode', 'intellij', 'vim', 'linux', 'unix'
    ],
    // Methodologies & Soft Skills
    methodologies: [
      'agile', 'scrum', 'kanban', 'waterfall', 'lean', 'devops', 'ci/cd',
      'tdd', 'bdd', 'pair programming', 'code review', 'design patterns',
      'solid principles', 'clean code', 'refactoring', 'debugging'
    ],
    // Business & Analytics
    business: [
      'excel', 'power bi', 'tableau', 'looker', 'google analytics', 'mixpanel',
      'amplitude', 'seo', 'sem', 'crm', 'erp', 'salesforce', 'hubspot',
      'project management', 'product management', 'business analysis'
    ],
    // Soft Skills
    soft: [
      'communication', 'leadership', 'teamwork', 'problem solving', 'critical thinking',
      'time management', 'collaboration', 'adaptability', 'creativity', 'mentoring',
      'presentation', 'negotiation', 'conflict resolution', 'decision making'
    ]
  };

  const textLower = text.toLowerCase();
  const foundSkills = [];
  const skillCategories = {};

  // Extract skills from all categories
  Object.entries(skillsDatabase).forEach(([category, skills]) => {
    skills.forEach(skill => {
      if (textLower.includes(skill)) {
        foundSkills.push(skill);
        if (!skillCategories[category]) {
          skillCategories[category] = [];
        }
        skillCategories[category].push(skill);
      }
    });
  });

  return {
    allSkills: [...new Set(foundSkills)],
    byCategory: skillCategories,
    count: foundSkills.length
  };
};

// Advanced AI analysis function with multiple scoring factors
const analyzeResume = (resumeText, jobDescription) => {
  // Extract keywords from both texts
  const resumeKeywords = extractKeywords(resumeText);
  const jobKeywords = extractKeywords(jobDescription);

  // Calculate word frequencies
  const resumeFreq = calculateWordFrequency(resumeKeywords);
  const jobFreq = calculateWordFrequency(jobKeywords);

  // Calculate cosine similarity
  const similarity = cosineSimilarity(resumeFreq, jobFreq);

  // Calculate keyword match percentage with fuzzy matching
  const matchedKeywords = [];
  const resumeTextLower = resumeText.toLowerCase();
  
  jobKeywords.forEach(keyword => {
    // Direct match in keywords array
    if (resumeKeywords.includes(keyword)) {
      matchedKeywords.push(keyword);
    }
    // Fuzzy match - check if keyword exists anywhere in resume text
    else if (resumeTextLower.includes(keyword)) {
      matchedKeywords.push(keyword);
    }
    // Partial match for compound words (e.g., "javascript" matches "java script")
    else if (keyword.length > 4) {
      const keywordParts = keyword.split(/[\s-]/);
      if (keywordParts.every(part => part.length > 2 && resumeTextLower.includes(part))) {
        matchedKeywords.push(keyword);
      }
    }
  });
  
  const keywordMatchPercentage = jobKeywords.length > 0 
    ? (matchedKeywords.length / jobKeywords.length) * 100 
    : 0;

  // Extract skills with categories
  const resumeSkills = extractSkills(resumeText);
  const jobSkills = extractSkills(jobDescription);

  // Calculate skill match score with fuzzy matching
  const matchedSkills = [];
  
  jobSkills.allSkills.forEach(requiredSkill => {
    // Direct match
    if (resumeSkills.allSkills.includes(requiredSkill)) {
      matchedSkills.push(requiredSkill);
    }
    // Fuzzy match in resume text
    else if (resumeTextLower.includes(requiredSkill)) {
      matchedSkills.push(requiredSkill);
    }
    // Check for variations (e.g., "nodejs" vs "node.js" vs "node")
    else {
      const skillVariations = [
        requiredSkill.replace(/\s+/g, ''),  // Remove spaces
        requiredSkill.replace(/\./g, ''),   // Remove dots
        requiredSkill.replace(/-/g, ''),    // Remove hyphens
        requiredSkill.replace(/js$/i, ''),  // Remove 'js' suffix
      ];
      
      if (skillVariations.some(variation => 
        variation.length > 2 && resumeTextLower.includes(variation)
      )) {
        matchedSkills.push(requiredSkill);
      }
    }
  });
  
  const skillMatchPercentage = jobSkills.allSkills.length > 0
    ? (matchedSkills.length / jobSkills.allSkills.length) * 100
    : 0;

  // Calculate experience indicators
  const experienceScore = calculateExperienceScore(resumeText);

  // Calculate education score
  const educationScore = calculateEducationScore(resumeText);

  // Multi-factor weighted scoring
  const weights = {
    similarity: 0.25,        // 25% - Semantic similarity
    keywords: 0.30,          // 30% - Keyword matching
    skills: 0.30,            // 30% - Skill matching
    experience: 0.10,        // 10% - Experience indicators
    education: 0.05          // 5% - Education indicators
  };

  const matchScore = Math.round(
    (similarity * 100 * weights.similarity) +
    (keywordMatchPercentage * weights.keywords) +
    (skillMatchPercentage * weights.skills) +
    (experienceScore * weights.experience) +
    (educationScore * weights.education)
  );

  // Generate detailed AI suggestions
  const suggestions = generateAdvancedSuggestions(
    matchScore,
    matchedKeywords,
    jobKeywords,
    resumeSkills,
    jobSkills,
    matchedSkills,
    experienceScore,
    educationScore
  );

  // Generate detailed analysis report
  const detailedAnalysis = {
    overallScore: Math.min(matchScore, 100),
    breakdown: {
      semanticSimilarity: Math.round(similarity * 100),
      keywordMatch: Math.round(keywordMatchPercentage),
      skillMatch: Math.round(skillMatchPercentage),
      experienceIndicators: experienceScore,
      educationIndicators: educationScore
    },
    skills: {
      total: resumeSkills.count,
      matched: matchedSkills.length,
      missing: jobSkills.allSkills.filter(s => !matchedSkills.includes(s)),
      byCategory: resumeSkills.byCategory
    },
    keywords: {
      matched: matchedKeywords,
      missing: jobKeywords.filter(k => !matchedKeywords.includes(k)).slice(0, 15)
    }
  };

  return {
    matchScore: Math.min(matchScore, 100),
    skills: resumeSkills.allSkills,
    matchedKeywords,
    missingKeywords: jobKeywords.filter(k => !matchedKeywords.includes(k)).slice(0, 15),
    suggestions,
    detailedAnalysis
  };
};

// Calculate experience score based on indicators
const calculateExperienceScore = (text) => {
  const textLower = text.toLowerCase();
  let score = 0;

  // Years of experience indicators
  const yearPatterns = [
    /(\d+)\+?\s*years?/gi,
    /(\d+)\+?\s*yrs?/gi,
    /experience.*?(\d+)/gi
  ];

  let maxYears = 0;
  yearPatterns.forEach(pattern => {
    const matches = textLower.matchAll(pattern);
    for (const match of matches) {
      const years = parseInt(match[1]);
      if (years > maxYears) maxYears = years;
    }
  });

  // Score based on years
  if (maxYears >= 10) score += 100;
  else if (maxYears >= 7) score += 90;
  else if (maxYears >= 5) score += 80;
  else if (maxYears >= 3) score += 70;
  else if (maxYears >= 1) score += 60;
  else score += 40;

  // Check for senior/lead positions
  const seniorityKeywords = [
    'senior', 'lead', 'principal', 'architect', 'head of', 'director',
    'manager', 'chief', 'vp', 'vice president', 'cto', 'ceo'
  ];
  
  const hasSeniority = seniorityKeywords.some(keyword => textLower.includes(keyword));
  if (hasSeniority) score = Math.min(score + 10, 100);

  return Math.min(score, 100);
};

// Calculate education score
const calculateEducationScore = (text) => {
  const textLower = text.toLowerCase();
  let score = 50; // Base score

  // Degree levels
  const degrees = {
    'phd': 100,
    'doctorate': 100,
    'post doctoral': 100,
    'masters': 90,
    'msc': 90,
    'mba': 90,
    'bachelor': 80,
    'bsc': 80,
    'btech': 80,
    'be ': 80,
    'diploma': 70,
    'associate': 70,
    'certification': 65,
    'certified': 65
  };

  let maxDegreeScore = 50;
  Object.entries(degrees).forEach(([degree, degreeScore]) => {
    if (textLower.includes(degree)) {
      maxDegreeScore = Math.max(maxDegreeScore, degreeScore);
    }
  });

  score = maxDegreeScore;

  // Prestigious institutions (bonus)
  const prestigiousKeywords = [
    'iit', 'mit', 'stanford', 'harvard', 'oxford', 'cambridge',
    'berkeley', 'carnegie mellon', 'caltech', 'princeton', 'yale'
  ];
  
  const hasPrestigious = prestigiousKeywords.some(keyword => textLower.includes(keyword));
  if (hasPrestigious) score = Math.min(score + 10, 100);

  return Math.min(score, 100);
};

// Generate advanced AI suggestions with detailed insights
const generateAdvancedSuggestions = (
  score, 
  matchedKeywords, 
  jobKeywords, 
  resumeSkills, 
  jobSkills, 
  matchedSkills,
  experienceScore,
  educationScore
) => {
  const suggestions = [];

  // Overall assessment
  if (score >= 85) {
    suggestions.push('🌟 EXCELLENT MATCH! This candidate is highly qualified for the position.');
    suggestions.push('✅ Recommendation: Fast-track to interview stage.');
  } else if (score >= 70) {
    suggestions.push('⭐ STRONG MATCH! Candidate aligns well with job requirements.');
    suggestions.push('✅ Recommendation: Schedule interview to assess cultural fit.');
  } else if (score >= 55) {
    suggestions.push('✓ MODERATE MATCH. Candidate shows potential but has some gaps.');
    suggestions.push('⚠️ Recommendation: Review carefully and consider for phone screening.');
  } else if (score >= 40) {
    suggestions.push('⚠️ BELOW AVERAGE MATCH. Significant gaps in qualifications.');
    suggestions.push('📋 Recommendation: Consider only if candidate pool is limited.');
  } else {
    suggestions.push('❌ LOW MATCH. Candidate does not meet minimum requirements.');
    suggestions.push('🚫 Recommendation: Not recommended for this position.');
  }

  // Keyword analysis
  const keywordMatchPercentage = jobKeywords.length > 0 
    ? (matchedKeywords.length / jobKeywords.length) * 100 
    : 0;
  
  if (keywordMatchPercentage >= 80) {
    suggestions.push(`📊 Excellent keyword alignment (${Math.round(keywordMatchPercentage)}% match).`);
  } else if (keywordMatchPercentage >= 60) {
    suggestions.push(`📊 Good keyword coverage (${Math.round(keywordMatchPercentage)}% match).`);
  } else if (keywordMatchPercentage >= 40) {
    suggestions.push(`📊 Moderate keyword match (${Math.round(keywordMatchPercentage)}%). Some key terms missing.`);
  } else {
    suggestions.push(`📊 Low keyword match (${Math.round(keywordMatchPercentage)}%). Many required terms absent.`);
  }

  // Skills analysis
  const skillMatchPercentage = jobSkills.allSkills.length > 0
    ? (matchedSkills.length / jobSkills.allSkills.length) * 100
    : 0;

  if (resumeSkills.count >= 20) {
    suggestions.push(`💼 Extensive skill portfolio (${resumeSkills.count} skills detected).`);
  } else if (resumeSkills.count >= 10) {
    suggestions.push(`💼 Solid skill set (${resumeSkills.count} skills detected).`);
  } else if (resumeSkills.count >= 5) {
    suggestions.push(`💼 Basic skill set (${resumeSkills.count} skills detected).`);
  } else {
    suggestions.push(`⚠️ Limited skills mentioned (${resumeSkills.count} skills detected).`);
  }

  if (skillMatchPercentage >= 70) {
    suggestions.push(`🎯 ${matchedSkills.length}/${jobSkills.allSkills.length} required skills matched - Excellent!`);
  } else if (skillMatchPercentage >= 50) {
    suggestions.push(`🎯 ${matchedSkills.length}/${jobSkills.allSkills.length} required skills matched - Good coverage.`);
  } else if (skillMatchPercentage >= 30) {
    suggestions.push(`⚠️ ${matchedSkills.length}/${jobSkills.allSkills.length} required skills matched - Gaps present.`);
  } else {
    suggestions.push(`❌ ${matchedSkills.length}/${jobSkills.allSkills.length} required skills matched - Significant gaps.`);
  }

  // Category-wise skill analysis
  const categories = Object.keys(resumeSkills.byCategory);
  if (categories.length >= 5) {
    suggestions.push(`🔧 Multi-domain expertise across ${categories.length} technology areas.`);
  }

  // Programming languages
  if (resumeSkills.byCategory.programming && resumeSkills.byCategory.programming.length >= 3) {
    suggestions.push(`💻 Proficient in ${resumeSkills.byCategory.programming.length} programming languages.`);
  }

  // Cloud & DevOps
  if (resumeSkills.byCategory.cloud && resumeSkills.byCategory.cloud.length >= 2) {
    suggestions.push(`☁️ Cloud/DevOps experience detected (${resumeSkills.byCategory.cloud.join(', ')}).`);
  }

  // AI/ML
  if (resumeSkills.byCategory.aiml && resumeSkills.byCategory.aiml.length >= 2) {
    suggestions.push(`🤖 AI/ML expertise found (${resumeSkills.byCategory.aiml.join(', ')}).`);
  }

  // Experience analysis
  if (experienceScore >= 90) {
    suggestions.push('👔 Senior-level experience profile detected.');
  } else if (experienceScore >= 70) {
    suggestions.push('👔 Mid to senior-level experience indicated.');
  } else if (experienceScore >= 60) {
    suggestions.push('👔 Mid-level experience profile.');
  } else {
    suggestions.push('👔 Entry to mid-level experience indicated.');
  }

  // Education analysis
  if (educationScore >= 90) {
    suggestions.push('🎓 Advanced degree (Masters/PhD) holder.');
  } else if (educationScore >= 80) {
    suggestions.push('🎓 Bachelor\'s degree or equivalent qualification.');
  } else if (educationScore >= 65) {
    suggestions.push('🎓 Technical certification or diploma holder.');
  }

  // Missing critical skills
  const missingSkills = jobSkills.allSkills.filter(s => !matchedSkills.includes(s));
  if (missingSkills.length > 0 && missingSkills.length <= 5) {
    suggestions.push(`⚠️ Missing skills: ${missingSkills.slice(0, 5).join(', ')}.`);
  } else if (missingSkills.length > 5) {
    suggestions.push(`⚠️ Multiple skills gaps detected (${missingSkills.length} skills missing).`);
    suggestions.push(`   Top missing: ${missingSkills.slice(0, 3).join(', ')}, and ${missingSkills.length - 3} more.`);
  }

  // Soft skills
  if (resumeSkills.byCategory.soft && resumeSkills.byCategory.soft.length >= 3) {
    suggestions.push(`🤝 Strong soft skills profile (${resumeSkills.byCategory.soft.join(', ')}).`);
  }

  // Final recommendation
  suggestions.push('\n📌 NEXT STEPS:');
  if (score >= 70) {
    suggestions.push('   1. Schedule technical interview');
    suggestions.push('   2. Prepare role-specific questions');
    suggestions.push('   3. Verify experience claims with references');
  } else if (score >= 55) {
    suggestions.push('   1. Conduct phone screening first');
    suggestions.push('   2. Assess willingness to learn missing skills');
    suggestions.push('   3. Consider for junior/training positions');
  } else {
    suggestions.push('   1. Keep in talent pool for future opportunities');
    suggestions.push('   2. Recommend skill development areas');
    suggestions.push('   3. Consider for different role if available');
  }

  return suggestions.join('\n');
};

// Legacy function for backward compatibility
const generateSuggestions = (score, matched, required, skills) => {
  return generateAdvancedSuggestions(
    score,
    matched,
    required,
    { allSkills: Array.isArray(skills) ? skills : [], byCategory: {}, count: Array.isArray(skills) ? skills.length : 0 },
    { allSkills: [], byCategory: {}, count: 0 },
    [],
    70,
    70
  );
};

module.exports = {
  analyzeResume,
  extractSkills,
  extractKeywords
};
