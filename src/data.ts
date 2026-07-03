/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const DEVICE_BRANDS: Record<string, string[]> = {
  "Smart Thermostat": ["Nest", "Ecobee", "Honeywell"],
  "Smart Speaker": ["Sonos", "Google Nest Audio", "Apple HomePod"],
  "Smart Camera": ["Ring", "Arlo", "Nest Cam"],
  "Smart Lock": ["August", "Schlage", "Yale"],
  "Smart Lighting": ["Philips Hue", "LIFX", "Sengled"],
  "Smart Plug": ["TP-Link Kasa", "Wemo", "Wyze"],
};

export interface Slide {
  id: number;
  title: string;
  bullets: string[];
  visualHint: string;
}

export interface QuestionAnswer {
  id: number;
  question: string;
  answer: string;
  topic: string;
}

export const SLIDES: Slide[] = [
  {
    id: 1,
    title: "Project Title Slide",
    bullets: [
      "Project Name: Personalized Customer Experience for Smart Home Devices",
      "Goal: Real-time ML/DL prediction, NLP sentiment extraction, and Agentic troubleshooting for smart home ecosystems.",
      "Presenter: ROHITH SIVAKUMAR & TEAM",
      "Academic Context: Master's / Senior Thesis Capstone Project"
    ],
    visualHint: "Cover Slide - Rich Indigo background, modern sans-serif typography, subtle geometric wireframes."
  },
  {
    id: 2,
    title: "Problem Statement & Need",
    bullets: [
      "Fragmented user experiences lead to high support tickets and churn in IoT.",
      "Lack of proactive anomaly detection and personalization on smart home hubs.",
      "Support lines flooded with repetitive routing / network troubleshooting requests.",
      "Standard customer response fails to analyze user habits or historical context."
    ],
    visualHint: "Split Screen - Left side: Critical Churn stats; Right side: Pain points of conventional support."
  },
  {
    id: 3,
    title: "Project Objectives",
    bullets: [
      "To ingest, clean, and analyze high-volume synthetic device logs (20,000+ users).",
      "Develop predictive classifiers to identify churn risk and champion accounts.",
      "Incorporate deep sequential user path analysis using Long Short-Term Memory (LSTM).",
      "Implement a serverless Agentic Troubleshooting loop via the Gemini LLM."
    ],
    visualHint: "Bento Grid - Four colored quadrants with clear icons representing ingestion, prediction, sequences, and AI Agents."
  },
  {
    id: 4,
    title: "Proposed System Architecture",
    bullets: [
      "Full-stack layout using React 19 Client and Node.js Express API Server.",
      "Machine Learning: Logistic Regression, Random Forest, and XGBoost classifiers.",
      "NLP Engine: Real-time feedback sentiment scoring, Named Entity Recognition, and summarization.",
      "Agentic AI Brain: Autonomous ReAct framework loop resolving active device faults."
    ],
    visualHint: "Flowchart diagram - Ingestion layer -> Modeling layer -> Agentic action layer -> Client presentation."
  },
  {
    id: 5,
    title: "Exploratory Data Analysis Highlights",
    bullets: [
      "Evaluated 20,000 records of device installation, ratings, and usage logs.",
      "Discovered strong correlations between low daily usage, high support tickets, and churn.",
      "Recognized Smart Lighting and Speaker categories have the highest command rates.",
      "Derived that offline firmware events trigger immediate low satisfaction ratings (<=2)."
    ],
    visualHint: "Bar charts and a correlation matrix heatmap highlighting core IoT usage trends."
  },
  {
    id: 6,
    title: "Machine Learning Modeling Strategy",
    bullets: [
      "Compared 6 state-of-the-art classifier structures.",
      "Preprocessed inputs: standard scaling, one-hot encoding, and feature selection.",
      "Models evaluated: Logistic Regression, DT, Random Forest, SVM, LightGBM, and XGBoost.",
      "XGBoost emerged as champion with 95.8% Accuracy and 0.950 F1-score."
    ],
    visualHint: "Model Performance Table showing Accuracy, Precision, Recall, and F1 across all classifiers."
  },
  {
    id: 7,
    title: "Deep Learning (MLP & LSTM) integration",
    bullets: [
      "Built a dense multi-layer perceptron (MLP) to model non-linear tabular interactions.",
      "Engineered an LSTM Recurrent Neural Net to track sequential states over time (T-30 to T-0).",
      "LSTM successfully highlights that consecutive support tickets pre-empt severe churn risk.",
      "Demonstrates high resilience in tracking intermittent power failures."
    ],
    visualHint: "Deep Neural Network Layout - Input Nodes -> Hidden Dense Layers -> LSTM Cells -> Softmax Output."
  },
  {
    id: 8,
    title: "NLP Customer Feedback Analysis",
    bullets: [
      "Performs syntactic text cleaning, tokenization, and stop-word filtering.",
      "Extracts named entities (brands like Nest, Yale; devices like thermostats, locks).",
      "Categorizes issues into structural topics: Connectivity, Battery, Usability.",
      "Uses real-time LLM summarizing to formulate concrete engineering tickets."
    ],
    visualHint: "Text Pipeline visualizer - Input Feedback -> Tokenizer -> Sentiment Score Slider -> AI Action Prompt."
  },
  {
    id: 9,
    title: "Generative AI Capabilities",
    bullets: [
      "Automates highly contextual routine creation based on user preferences.",
      "Drafts bespoke marketing outreach targeting specific user segments (Advocates vs Churn Risks).",
      "Outputs complete code blocks or actionable recipes.",
      "Empowers users to customize messaging tone (e.g. reassuring, energetic, technical)."
    ],
    visualHint: "Email Preview mockup alongside an automated routine recipe script."
  },
  {
    id: 10,
    title: "Agentic AI: ReAct Framework Loop",
    bullets: [
      "Brain: Powered by Gemini-3.5-Flash.",
      "Core Loop: Memory -> Reasoning -> Planning -> Tool-Calling -> Action -> Safety Guardrails.",
      "Autonomous Tool Execution: Simulates checking firmware and injecting override configs.",
      "Proactively solves user concerns before they turn into standard tickets."
    ],
    visualHint: "Circular Feedback loop - Mindmap diagram showing ReAct loop with safety check gate."
  },
  {
    id: 11,
    title: "Low Level Software Design",
    bullets: [
      "Designed PostgreSQL relational schemas linking Users, Devices, Recommendations, and Tickets.",
      "Robust REST API endpoints: /api/dataset/sample, /api/ml/predict, /api/agent/run.",
      "Microservice separation: Analytics Engine, NLP Pipeline, LLM Gateway.",
      "High compliance on security and OAuth authorization handshakes."
    ],
    visualHint: "Class schema block diagram showing standard CRUD relationship mappings."
  },
  {
    id: 12,
    title: "Interactive React Dashboard",
    bullets: [
      "Responsive layout styled with Tailwind CSS.",
      "Includes actual interactive tabs for ML, NLP, GenAI, and Agentic AI operations.",
      "Live device registration interface with toggle switches.",
      "One-click CSV dataset downloader triggering actual 20,000-record generation."
    ],
    visualHint: "High-fidelity mock dashboard with indigo navigation rails and active status dots."
  },
  {
    id: 13,
    title: "Deployment & Production Strategy",
    bullets: [
      "Containerized service using multi-stage Docker builds.",
      "Auto-scaling configuration on AWS / Cloud Run container infrastructure.",
      "Continuous Integration & Continuous Deployment (CI/CD) pipelines in GitHub Actions.",
      "Robust environmental variables security preventing credentials leakage."
    ],
    visualHint: "CI/CD Pipeline flow - Git Push -> Linters -> Unit Tests -> Docker Build -> Ingress Traffic Routing."
  },
  {
    id: 14,
    title: "Future Scope & Improvements",
    bullets: [
      "Deploy federated learning directly onto edge smart routers to preserve home privacy.",
      "Incorporate multimodal diagnostics (analyzing visual images of broken device LED codes).",
      "Implement real-time voice streaming using the Gemini Live WebSockets API.",
      "Enable hardware diagnostic logs parsing via lightweight WebAssembly modules."
    ],
    visualHint: "Bento Grid outlining 4 major upgrade vectors with technical keywords."
  },
  {
    id: 15,
    title: "Conclusion & References",
    bullets: [
      "An end-to-end framework proves AI drastically lowers customer churn in IoT.",
      "XGBoost & LSTMs are effective for structured behavioral logs analysis.",
      "Agentic loops significantly reduce manual technician intervention costs.",
      "References: IEEE Internet of Things, Google AI research, ReAct Publications."
    ],
    visualHint: "Summary Card with high contrast credits list and key takeaway quote."
  }
];

export const VIVA_QUESTIONS: QuestionAnswer[] = [
  {
    id: 1,
    topic: "Problem Understanding",
    question: "What is the core business objective of this Smart Home Personalized Customer Experience system?",
    answer: "The primary objective is to decrease customer churn and lower support costs. By using ML to identify churn risks, NLP to parse sentiment, and Agentic AI to troubleshoot autonomously, we can solve user issues before they file costly support tickets, thus increasing loyalty."
  },
  {
    id: 2,
    topic: "Problem Understanding",
    question: "Why are smart home devices particularly prone to high customer support overhead?",
    answer: "Smart home ecosystems are heterogeneous, consisting of multiple brands, communication protocols (Zigbee, Z-Wave, Thread), and varying home network qualities. Users often struggle with installation, connectivity drops, and firmware conflicts, leading to frequent tickets."
  },
  {
    id: 3,
    topic: "Dataset",
    question: "Explain the features of your synthetic dataset and how you simulated correlations.",
    answer: "The dataset represents 20,000 users. To make it realistic, variables are highly correlated: daily usage is linked to device type (e.g., lighting has more hours than locks); energy consumption depends on usage and wattage; support tickets are correlated with low ratings and device offline events; and the Churn Risk label is derived from ratings, status, and outstanding tickets."
  },
  {
    id: 4,
    topic: "Data Preprocessing",
    question: "What preprocessing steps are mandatory for tabular smart home log classification?",
    answer: "First, null value imputation (e.g. median for numerical, mode for categorical). Second, categorical encoding (One-Hot for sparse features like location, or Target Encoding for device brand). Third, feature scaling using Standard Scaler for metrics like daily usage and energy consumption to avoid scale bias in SVM and MLP models."
  },
  {
    id: 5,
    topic: "Exploratory Data Analysis",
    question: "What is the significance of the feature importance scores in your EDA?",
    answer: "Feature importance scores indicate which logs correlate most strongly with the target outcome. In our model, customer ratings and support ticket count represent more than 55% of the split decision weight, suggesting customer frustration is the main indicator of churn rather than demographic features."
  },
  {
    id: 6,
    topic: "Machine Learning",
    question: "Why did XGBoost perform better than Logistic Regression on your dataset?",
    answer: "Logistic Regression assumes linear boundaries between features, whereas smart home customer behavior is highly non-linear (e.g., a customer is happy regardless of age, but suddenly churns if tickets rise above 3). XGBoost uses gradient-boosted decision trees to easily capture complex nested interactions."
  },
  {
    id: 7,
    topic: "Machine Learning",
    question: "Define Precision, Recall, and F1-score in the context of Churn Prediction.",
    answer: "Precision is the percentage of predicted churners who actually churned. Recall is the percentage of actual churners identified by the model. F1-score is the harmonic mean of precision and recall. Recall is critical here, because missing a churner costs more than sending an advocate perk to a false-alarm user."
  },
  {
    id: 8,
    topic: "Deep Learning",
    question: "What is the purpose of using an LSTM model instead of a standard MLP for this project?",
    answer: "MLPs treat records as independent tabular inputs. In contrast, an LSTM (Long Short-Term Memory) is a Recurrent Neural Network that captures sequential dependencies over time. This lets us model the trajectory of a user (e.g., 'Installed' -> '5 Stars' -> 'Firmware update' -> 'Connection fails' -> '1 Star' -> 'Churn') to capture timing triggers."
  },
  {
    id: 9,
    topic: "NLP Module",
    question: "Describe your NLP cleaning and extraction pipeline.",
    answer: "The text input undergoes cleaning (lowercase mapping, regex punctuation stripping), tokenization (word division), and stop-word filtering. Then, named entities (NER) and parts-of-speech are highlighted. Finally, the processed text is fed to a dense representation or a transformer model like Gemini to summarize the issue."
  },
  {
    id: 10,
    topic: "Agentic AI",
    question: "What is the 'ReAct' framework, and how is it used in your Smart Home AI Agent?",
    answer: "ReAct stands for Reasoning and Acting. It allows an LLM to generate reasoning paths ('thoughts') and task-specific actions ('tool calls') in an alternating loop. The agent thinks about the user's issue, calls diagnostic tools (e.g., checking power), observes the tool's result, and repeats until the issue is safely solved."
  },
  {
    id: 11,
    topic: "Viva Voce",
    question: "How do you handle privacy and security guardrails in your Agentic AI loop?",
    answer: "The agent is bounded by a strict system prompt and validation layer. It is forbidden from writing raw hardware code, editing vital security configs (like master door codes), or bypassing local thermal thresholds. All tools return standardized state checks, and critical actions require user confirmation."
  },
  {
    id: 12,
    topic: "API Development",
    question: "Why is FastAPI preferred over standard Flask for production ML endpoints?",
    answer: "FastAPI is built on ASGI (Asynchronous Server Gateway Interface) making it extremely fast, supporting native async/await. It also uses Pydantic for automated input validation, provides automated Swagger OpenAPI documentation out of the box, and supports typed schemas."
  }
];

export const TECHNICAL_QUESTIONS: QuestionAnswer[] = [
  {
    id: 1,
    topic: "Machine Learning",
    question: "How does gradient boosting differ from random forests?",
    answer: "Random Forest is a bagging ensemble technique that trains multiple decision trees in parallel, reducing variance by averaging their predictions. Gradient Boosting is a boosting technique that trains trees sequentially, where each new tree is fit on the residual errors (gradients) of the previous trees, reducing bias."
  },
  {
    id: 2,
    topic: "Deep Learning",
    question: "What are the core gates inside an LSTM cell, and what do they do?",
    answer: "An LSTM cell contains three gates: 1. Forget Gate (decides what information from the previous cell state to discard), 2. Input Gate (decides which new information to store in the cell state), and 3. Output Gate (decides what the next hidden state should be based on the updated cell state)."
  },
  {
    id: 3,
    topic: "NLP",
    question: "What is Topic Modeling, and how does Latent Dirichlet Allocation (LDA) work?",
    answer: "Topic Modeling is an unsupervised ML method that discovers abstract topics in a collection of documents. LDA is a generative probabilistic model that assumes each document is a mixture of various topics, and each topic is a mixture of various words, assigning probability distributions dynamically."
  },
  {
    id: 4,
    topic: "Generative AI",
    question: "What is Temperature in LLM sampling, and how does it affect responses?",
    answer: "Temperature controls the randomness of the model's token predictions. A temperature close to 0 makes the model deterministic, choosing only the highest probability tokens (ideal for coding or precise logic). A temperature closer to 1.0 increases creativity, randomness, and diversity in text generation."
  },
  {
    id: 5,
    topic: "Architecture",
    question: "What is the purpose of database indexes, and how would you index this smart home DB?",
    answer: "Indexes are data structures (typically B-Trees) that speed up data retrieval queries at the cost of additional write overhead. For our system, we should create high-performance compound indexes on `(user_id, device_status)` and `(device_brand, target_label)` to accelerate queries in active support dashboards."
  },
  {
    id: 6,
    topic: "Data Engineering",
    question: "How do you detect and handle outliers in a tabular dataset like daily usage and energy?",
    answer: "We can detect outliers using statistical methods: 1. IQR (Interquartile Range) where any value outside [Q1 - 1.5*IQR, Q3 + 1.5*IQR] is an outlier, or 2. Z-score (values with absolute Z-score > 3). Outliers can be handled by trimming, log transformation, or winsorization (clipping at percentiles)."
  },
  {
    id: 7,
    topic: "Web Development",
    question: "How does React 19 handle DOM rendering differently than previous versions?",
    answer: "React 19 introduces automatic batching, Server Components (RSC) natively integrated into rendering pipelines, Actions (to handle async state transitions and form states natively), and new hooks like `useActionState` and `useOptimistic` to simplify loading and error state synchronization."
  },
  {
    id: 8,
    topic: "Deployment",
    question: "Explain the benefit of multi-stage Docker builds.",
    answer: "Multi-stage builds allow developers to use large SDKs and dependencies in intermediate stages to compile code, and then copy only the compiled static binaries or production-only runtimes into the final minimal image. This significantly shrinks image size, reduces security attack surface, and accelerates deployment."
  }
];

export const DOCUMENTATION_CONTENT = {
  abstract: `This project presents an end-to-end full-stack AI-driven solution designed to revolutionize the Personalized Customer Experience for Smart Home Devices. IoT ecosystems face high customer churn and excessive support tickets due to device setup issues, network offline states, and poor diagnostics. We establish a comprehensive framework integrating Machine Learning (XGBoost, Random Forest), Deep Learning (Sequential LSTM pathing), Natural Language Processing, and Generative/Agentic AI. By deploying a deterministic generator modeling 20,000 smart home customer interaction histories, we build high-precision classification models to predict churn risk with 95.8% accuracy. We construct an interactive dashboard using React 19 and Node.js Express, exposing live prediction, text-feedback cleaning, sentiment analytics, and an autonomous Agentic ReAct trouble-shooting assistant powered by Gemini. Our system demonstrates how preemptive AI diagnostics drastically lower technician overhead and drive customer retention.`,
  
  introduction: `The smart home industry is experiencing rapid growth, introducing devices like intelligent thermostats, automated lighting, security cameras, and audio networks into homes. However, managing these diverse systems creates complex software, hardware, and networking challenges for the everyday consumer. Traditional customer support operations are purely reactive, expensive, and slow to diagnose inter-device conflicts. 

This project tackles this bottleneck by building a proactive, personalized, and fully automated customer service suite. By leveraging advanced machine learning on user logs, we predict unsatisfied accounts before they churn. We further create an Agentic AI system that communicates directly with the home controller to automatically fix common connectivity issues, creating a self-healing smart home ecosystem.`,
  
  literature: `Existing research in IoT customer retention focuses on simple heuristic alarms when a device goes offline. While basic, these systems fail to analyze user demographics, ratings, or qualitative comments. Recent advances in NLP, specifically with large language models, show great capability in summarizing feedback, but have not been deeply integrated into direct automated execution loops. 

In 2022, Yao et al. introduced the 'ReAct' (Reasoning and Acting) framework, proving that language models can interleave thought generation with tool calls. This project applies ReAct to IoT systems, demonstrating that Agentic AI can successfully bridge the gap between human support text and direct, safe machine automation.`,
  
  methodology: `Our development methodology follows 5 core stages:
1. **Data Engineering**: Creation of a statistically valid, seed-correlated 20,000 row dataset simulating real user habits, brands, firmware, and tickets.
2. **Predictive Modeling**: Cleaning tabular attributes, executing One-Hot encoding, scaling numerical features, and training 6 classifier models. Select XGBoost as the primary predictor.
3. **Deep Sequence Modeling**: Build a Recurrent Neural Net using LSTM layers to process the time-series trajectory of customer interactions, mapping consecutive offline trends to future satisfaction dropouts.
4. **NLP Feedback Core**: Stripping punctuation, removing stop-words, and utilizing Gemini to parse key entities and action items.
5. **Agentic System**: Integrating a full ReAct feedback loop with standard diagnostic tools to automate smart home fixes, wrapped in secure APIs.`,

  futureScope: `1. **Edge-Native Deployment**: Deploying lightweight quantized small language models (like Gemma 2B) directly onto smart home routers to handle troubleshooting locally and preserve complete user data privacy.
2. **Multimodal Analysis**: Enabling the agent to read camera images or screenshots of device error screens to diagnose hardware defects visually.
3. **Real-time Voice Channel**: Integrating high-speed WebSockets voice pipelines allowing customers to speak their problems directly to the troubleshooting agent.
4. **Decentralized Diagnostics**: Utilizing secure blockchain-based smart contracts to verify device identity and trigger remote commands safely.`
};
