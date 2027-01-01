export const PROJECTS = [
  // Lynxify
    {
    title: 'Lynxify for Android',
    featured: {
      summary:
        'I built a native Android player that streams music from a Navidrome server and recommends downloaded songs even when the device is offline.',
      alt: 'Lynxify’s Android home screen, song search results and album library.',
    },
    image: [
      '/project-images/lynxify-android-1.png',
      '/project-images/lynxify-android-2.png',
      '/project-images/lynxify-android-3.png',
    ],
    category: 'Mobile',
    type: 'Personal Project',
    date: 'Dec 2026',
    description:
      'Lynxify brings a self-hosted Navidrome library to Android. Listeners can browse albums, search for tracks, stream music and save songs for offline playback.',
    tags: ['Kotlin', 'Jetpack Compose', 'Media3 ExoPlayer', 'OkHttp', 'Navidrome'],
    highlights: [
      'Connects to Navidrome through the Subsonic API for search and streaming.',
      'Ranks autoplay suggestions on the device using listening history, genre, tempo and release year.',
      'Falls back to local recommendations when the server-side engine is unavailable and limits offline suggestions to downloaded tracks.',
    ],
    github: 'https://github.com/lynx-zenchar/Lynxify',
  },
  {
    title: 'Lynxify Recommendation Engine',
    featured: {
      summary:
        'I built a self-hosted music recommender that uses the sound of the last three tracks and listener feedback to pick what plays next.',
      alt: 'Lynxify music map showing tracks grouped by audio similarity and a list of matching songs.',
    },
    image: '/project-images/lynxify.png',
    category: 'AI/ML',
    type: 'Personal Project',
    date: 'Dec 2026',
    description:
      'Lynxify recommends music from a personal Navidrome library. It compares recordings by sound, then adjusts the queue using listening preferences and recent playback.',
    tags: ['Python', 'Discogs-EffNet', 'SQLite', 'Docker Compose', 'Navidrome'],
    highlights: [
      'Extracts 1,280-dimensional audio embeddings and caches them in SQLite.',
      'Weights the most recent track most heavily when comparing the last three songs with candidates using cosine similarity.',
      'Adjusts rankings using tempo, genre, energy and feedback, with spacing between repeated artists and albums.',
    ],
    github: 'https://github.com/lynx-zenchar/lynxify-recommendation-engine',
  },





  // ===== AI/ML Projects =====
  {
    title: 'Fine-Tuning BERT',
    featured: {
      summary:
        'I fine-tuned BERT to flag severe complaints in Yelp reviews, reaching 0.75 F1 for that class.',
      alt: 'BERT confusion matrix with 45 of 59 one-star reviews classified correctly.',
    },
    image: '/project-images/bert.png',
    category: 'AI/ML',
    type: 'Course Project',
    date: 'Mar 2026',
    description:
      'Fine-tuned bert-base-uncased on the Yelp Review Full dataset for 5-class sentiment triage, achieving 0.75 F1 on severe-complaint detection. Applied QLoRA to TinyLlama-1.1B for structured review summarization and built a governance & ethics dashboard evaluating model calibration, bias, and cross-model agreement.',
    tags: [
      'Python',
      'BERT',
      'TinyLlama',
      'QLoRA',
      'PEFT',
      'bitsandbytes',
      'Sentiment Analysis',
      'Dashboard',
    ],
    highlights: [
      '0.75 F1 on severe-complaint detection',
      'Automated per-class diagnostics & executive reporting',
      'Governance & ethics audit dashboard for model readiness',
    ],
    github:
      'https://github.com/lynx-zenchar/ProgrammingWithAIProjects/blob/main/notebooks/HW_FineTuning_BusinessLM_EleazarMatthew_clean.ipynb',
    demo: '',
  },
  {
    title: 'Multimodal Embeddings & CLIP/BLIP Pipeline',
    featured: {
      summary:
        'CLIP ranked the correct food first for eight of nine sample photos. I also used BLIP to generate captions.',
      alt: 'Top three CLIP predictions for each of nine Food101 photos.',
    },
    image: '/project-images/clip.png',
    category: 'AI/ML',
    type: 'Course Project',
    date: 'Mar 2026',
    description:
      'Deployed CLIP for zero-shot food category classification (Food101) achieving 89% top-1 accuracy on nine sample photos. Used BLIP to generate product descriptions from images and trained a custom sentence embedding model on amazon_polarity for improved retrieval accuracy.',
    tags: [
      'Python',
      'CLIP',
      'BLIP',
      'SentenceTransformer',
      'CosineSimilarity',
      'Contrastive Learning',
      'Zero-Shot',
      'Image Captioning',
      'Food101',
    ],
    highlights: [
      '8 of 9 sample photos classified correctly',
      'Auto-generated image captions for missing product descriptions',
      'Custom sentence embeddings benchmarked vs MiniLM',
    ],
    github:
      'https://github.com/lynx-zenchar/ProgrammingWithAIProjects/blob/main/notebooks/HW_Multimodal_Embeddings_Eleazar_Matthew_clean.ipynb',
    demo: '',
  },
  {
    title: 'Customer Insights & NLP Pipeline',
    featured: {
      summary:
        'I grouped over 10,000 customer reviews by topic and used Phi-3 to summarize recurring themes.',
      alt: 'A two-dimensional projection of customer feedback grouped into colored topic clusters.',
    },
    image: '/project-images/topics.png',
    category: 'AI/ML',
    type: 'Course Project',
    date: 'Feb 2026',
    description:
      'End-to-end topic modeling pipeline analyzing 10,000+ customer reviews via BERTopic, sentence transformers, and HDBSCAN. Integrated Phi-3 with few-shot chain prompting to automate executive summary generation and suppress hallucinations.',
    tags: [
      'Python',
      'BERTopic',
      'Phi-3',
      'PyTorch',
      'UMAP',
      'HDBSCAN',
      'Hugging Face',
    ],
    highlights: ['10,000+ reviews', 'Chain prompting', 'Automated reporting'],
    github:
      'https://github.com/lynx-zenchar/ProgrammingWithAIProjects/blob/main/notebooks/HW_TextCustomerInsights_EleazarMatthew_clean.ipynb',
    demo: '',
  },
  {
    title: 'Text Classification & Model Evaluation',
    alt: 'Confusion matrix for logistic regression on sentence embeddings across 77 banking intents.',
    image: '/project-images/banking.png',
    category: 'AI/ML',
    type: 'Course Project',
    date: 'Jan 2026',
    description:
      'Implemented five NLP classification approaches — transformers, embedding-based ML, centroid similarity, zero-shot, and generative models — on the Banking77 dataset (77 intent classes). Logistic regression on sentence embeddings achieved 0.92 F1.',
    tags: ['Python', 'RoBERTa', 'FLAN-T5', 'scikit-learn', 'Banking77', 'NLP'],
    highlights: ['0.92 F1-score', '77 intents', '5 architectures compared'],
    github:
      'https://github.com/lynx-zenchar/ProgrammingWithAIProjects/blob/main/notebooks/BANA6370_HW2_Eleazar_Matthew_clean.ipynb',
    demo: '',
  },
  {
    title: 'Semantic Search & RAG Pipeline',
    category: 'AI/ML',
    type: 'Course Project',
    date: 'Feb 2026',
    description:
      'Built a retrieval-augmented generation pipeline using FAISS vector indexing, Cohere embeddings, and Phi-3-mini for context-grounded QA over document corpora.',
    tags: ['Python', 'FAISS', 'Cohere', 'Phi-3-mini', 'RAG', 'Embeddings'],
    highlights: ['FAISS vector search', 'Grounded QA', 'Cohere embeddings'],
    github:
      'https://github.com/lynx-zenchar/ProgrammingWithAIProjects/blob/main/notebooks/HW_SemanticSearch_Generation_EleazarMatthew_clean.ipynb',
    demo: '',
  },

  // ===== Data Science Projects =====
  {
    title: 'U.S. Hospital Quality & Patient Experience Analysis',
    category: 'Data Science',
    type: 'Data Analyst · Course Project',
    date: 'Nov 2026',
    description:
      'Combined three CMS datasets in interactive Power BI dashboards to compare hospital ratings, nurse communication, and SEP-1 sepsis compliance across regions and nationwide.',
    highlights: [
      'SEP-1 compliance across five Dallas–Fort Worth counties was 14.1% higher than the national average.',
      'Nationwide, nonprofit hospitals had 17.9% higher average ratings than for-profit hospitals.',
    ],
    tags: ['Power BI', 'Power Query', 'DAX'],
    github:
      'https://github.com/lynx-zenchar/us-hospital-quality-analysis/tree/main',
  },
  {
    title: 'PPP Loan Risk & Compliance Analysis',
    category: 'Data Science',
    type: 'Data Engineer · Course Project',
    date: 'Apr 2026',
    description:
      'Analyzed Paycheck Protection Program lending data in Google BigQuery to flag unusual lending patterns and potential regulatory violations.',
    highlights: [
      'Joined relational tables containing 964,000 records each and used SQL window functions, subqueries, and conditional aggregations to identify anomalies.',
    ],
    tags: ['SQL', 'Google BigQuery', 'GCP'],
    github: 'https://github.com/lynx-zenchar/ppp-loan-risk-analysis',
  },
  {
    title: 'Heart Disease Classification',
    featured: {
      summary:
        'I compared four classifiers on the Cleveland heart disease dataset and examined which features drove their predictions.',
      alt: 'Random forest feature importance chart with thalach and thal ranked highest.',
    },
    category: 'Data Science',
    type: 'Course Project',
    date: 'Feb 2026',
    description:
      'Built a binary classification pipeline for the Cleveland Heart Disease dataset. Performed full EDA with correlation heatmaps, violin plots, and boxplots across clinical features stratified by disease condition. Trained and benchmarked Logistic Regression, K-NN, Random Forest, and XGBoost with unified ROC/AUC evaluation.',
    tags: [
      'Python',
      'scikit-learn',
      'XGBoost',
      'K-NN',
      'Random Forest',
      'Logistic Regression',
      'EDA',
      'Data Visualization',
      'Statsmodels',
    ],
    highlights: [
      'Multi-model ROC overlay for performance comparison',
      'Feature interpretability via Random Forest importance & Logistic Regression odds ratios',
      'Identified key clinical predictors of cardiovascular risk',
    ],
    github:
      'https://github.com/lynx-zenchar/Heart-Disease-Prediction-Analysis-/blob/main/Final_Project.ipynb',
    image: '/project-images/heartpred.png',
    demo: '',
  },

  // ===== Full Stack WebDev Projects =====
  {
    title: 'BuiltBuff Workout Tracker',
    alt: 'BuiltBuff workout history showing session totals and logged exercises.',
    category: 'Full Stack',
    type: 'Personal Project',
    date: 'Jun 2025 – Present',
    description:
      'Full-stack real-time workout tracking platform with React, Vite, and Back4App. Features 618 exercise templates, cloud sync, Recharts visualizations, and an LLM fitness coach via Groq API with RAG over user workout history.',
    tags: [
      'React',
      'Vite',
      'Chakra UI',
      'Back4App',
      'Recharts',
      'Groq API',
      'RAG',
    ],
    highlights: ['618 exercise templates', '100+ users', 'LLM fitness coach'],
    image: '/project-images/builtbuff.png',
    github: 'https://github.com/lynx-zenchar/BuiltBuff2',
    demo: 'https://builtbuff.netlify.app/',
  },
  {
    title: 'ThePensiveMatthew — Full-Stack Django Blog',
    category: 'Full Stack',
    type: 'Personal Project',
    date: 'Nov 2024',
    description:
      'Developed a full-stack Django blog platform featuring user authentication, CRUD operations, a commenting system, public journal, and featured posts filtering. Implemented responsive design, rich-text editing, and seamless media handling.',
    tags: [
      'Python',
      'Django',
      'Bootstrap',
      'CKEditor',
      'CRUD',
      'Full-Stack',
      'Vercel',
      'Crispy Forms',
      'User Authentication',
    ],
    highlights: [
      'Custom user models and relational database schema using Django ORM',
      'Integrated WYSIWYG editor with image uploads and media management',
      'Responsive UI with Bootstrap & Crispy Forms, deployed on Vercel',
    ],
    github: 'https://github.com/lynx-zenchar/thepensiveDjango',
    image: '/project-images/pensive.png',
    demo: 'https://thepensivematthew-django.vercel.app/',
  },
  {
    title: 'Personal Portfolio Website',
    category: 'Full Stack',
    type: 'Personal Project',
    date: 'Mar 2026',
    description:
      'Designed and built a multi-page personal portfolio from scratch using React and Vite. Features a responsive dark/light theme with a blue and white color palette, animated hero section with circular profile photo, timeline-based resume, categorized project gallery, and a certifications page. Deployed via Vercel with SPA routing.',
    tags: ['React', 'Vite', 'React Router', 'CSS Variables', 'Vercel'],
    highlights: [
      '4 pages with client-side routing',
      'Animated hero & profile photo',
      'Deployed on Vercel',
    ],
    image: '/project-images/portfolio.png',
    github: 'https://github.com/lynx-zenchar/matt-portfolio',
    demo: 'https://matteleazar.tech',
  },
]
