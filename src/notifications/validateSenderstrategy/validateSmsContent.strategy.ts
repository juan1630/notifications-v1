import { BadRequestException } from '@nestjs/common'
import { validateStrategyInterface } from './validateSender.strategy.interface.js'
import { isValidContent } from '../helpers/validEmail.js'

export  class validateContentStrategy implements  validateStrategyInterface{ 
    validate(payload: string): boolean {
        if(!isValidContent(payload)){
            throw new BadRequestException(`Description is grather than 160 characters`)
        }

        return true
    }
}