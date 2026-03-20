import { Model } from '../src/models/index';
import { AIService } from '../src/services/index';
import { normalizeData, calculateAccuracy } from '../src/utils/index';
import { loadData, preprocessData } from '../src/data/index';

describe('AI Solution Tests', () => {
    let model: Model;
    let aiService: AIService;

    beforeEach(() => {
        model = new Model();
        aiService = new AIService();
    });

    test('Model should initialize with empty input and output data', () => {
        expect(model.inputData).toEqual([]);
        expect(model.outputData).toEqual([]);
    });

    test('AIService should train model with provided data', () => {
        const data = loadData('path/to/data');
        const processedData = preprocessData(data);
        aiService.trainModel(processedData);
        expect(aiService.isTrained).toBe(true);
    });

    test('AIService should make predictions', () => {
        const input = [/* some input data */];
        const prediction = aiService.predict(input);
        expect(prediction).toBeDefined();
    });

    test('Utility function should normalize data', () => {
        const data = [1, 2, 3, 4, 5];
        const normalized = normalizeData(data);
        expect(normalized).toEqual([0, 0.25, 0.5, 0.75, 1]);
    });

    test('Utility function should calculate accuracy', () => {
        const predictions = [1, 0, 1, 1];
        const actual = [1, 0, 0, 1];
        const accuracy = calculateAccuracy(predictions, actual);
        expect(accuracy).toBeCloseTo(0.5);
    });
});