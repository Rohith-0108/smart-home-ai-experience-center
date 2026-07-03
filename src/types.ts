/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Device {
  id: string;
  name: string;
  type: string;
  brand: string;
  status: string;
  consumption: string;
  rating: number;
  firmware: string;
  tickets: number;
}

export interface DatasetStats {
  totalRecords: number;
  averages: {
    Age: number;
    Daily_Usage_Hours: number;
    Energy_Consumption_kWh: number;
    Commands_Per_Day: number;
    Customer_Rating: number;
    Support_Tickets: number;
  };
  distributions: {
    deviceType: Record<string, number>;
    deviceStatus: Record<string, number>;
    targetLabel: Record<string, number>;
    deviceBrand: Record<string, number>;
    location: Record<string, number>;
  };
}

export interface PredictionInputs {
  age: number;
  gender: string;
  location: string;
  deviceType: string;
  automation: string;
  usageHours: number;
  energyConsumption: number;
  tickets: number;
  rating: number;
  subscription: string;
}

export interface SequentialState {
  step: string;
  status: string;
}

export interface PredictionResult {
  predictedClass: string;
  probability: number;
  confidence: string;
  sequentialStatePath: SequentialState[];
  recommendedEngagementAction: string;
  inputReceived?: any;
}

export interface NLPResult {
  textLength: number;
  tokensCount: number;
  cleanTokens: string[];
  sentiment: string;
  score: number;
  entities: string[];
  topics: string[];
  summary: string;
  actionItem: string;
}

export interface GeneratorResult {
  output: string;
  promptUsed?: string;
  warning?: string;
}

export interface AgentResult {
  memory: string;
  reasoning: string;
  planning: string;
  toolCalling: string;
  action: string;
  safetyCheck: string;
  finalResponseMarkdown: string;
}
