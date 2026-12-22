import { BadRequestException } from '@nestjs/common'
import { validateStrategyInterface } from './validateSender.strategy.interface.js'
import { isValidPhonenumber } from '../helpers/validEmail.js'

export  class validateSenderSmsStrategy implements  validateStrategyInterface{ 
    validate(payload: string): boolean {
        if(!isValidPhonenumber(payload)){
            throw new BadRequestException(`${payload} is not a valid phone number`)
        }

        return true
    }
}