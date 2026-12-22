import { validateStrategyInterface } from "./validateSender.strategy.interface.js";

export class validateStrategyContext {

    constructor(
        private readonly strategy: validateStrategyInterface,
        private readonly payload: string
    ){}

    executeValidation() {
        return this.strategy.validate(this.payload)
    }
}