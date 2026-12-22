import { validateStrategyInterface } from "./validateSender.strategy.interface.js";

export class ValidateStrategyContext {
    constructor(
        private readonly validateStrategy: validateStrategyInterface,
        private readonly payload: string
    ){}

    validate() {
        this.validateStrategy.validate(this.payload)
    }
}