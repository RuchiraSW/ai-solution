export interface Model {
    inputData: any;
    outputData: any;
    train(data: any): void;
    predict(input: any): any;
}